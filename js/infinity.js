const canvas = document.getElementById("nightSky");
const ctx = canvas.getContext("2d");

function drawSky() {

    const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.65
    );

    gradient.addColorStop(0, "#501426");
    gradient.addColorStop(0.35, "#321321");
    gradient.addColorStop(0.7, "#1B101C");
    gradient.addColorStop(1, "#0C0912");
    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

function resizeCanvas() {

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    drawSky();
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

/* =========================
   HIBISCUS INTERACTION
========================= */

const finalFlower = document.getElementById("finalFlower");
const flowerIntro = document.getElementById("flowerIntro");

let hasAwakened = false;

finalFlower.addEventListener("click", function () {

    if (hasAwakened) return;

    hasAwakened = true;

    finalFlower.classList.add("awakening");
    flowerIntro.classList.add("awakening");

    setTimeout(function () {

        createParticles();

        flowerIntro.style.opacity = "0";
        flowerIntro.style.pointerEvents = "none";

        animateParticles();

    }, 3500);

});

/* =========================
   PARTICLE SYSTEM
========================= */

const flowerImage = finalFlower.querySelector("img");

const particles = [];

const sampleCanvas = document.createElement("canvas");
const sampleCtx = sampleCanvas.getContext("2d");

function createParticles() {

    particles.length = 0;

    const rect = flowerImage.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();

    sampleCanvas.width = Math.max(1, Math.round(rect.width));
    sampleCanvas.height = Math.max(1, Math.round(rect.height));

    sampleCtx.drawImage(
        flowerImage,
        0,
        0,
        sampleCanvas.width,
        sampleCanvas.height
    );

    const imageData = sampleCtx.getImageData(
        0,
        0,
        sampleCanvas.width,
        sampleCanvas.height
    );

    const pixels = imageData.data;

    const spacing = 4;

    for (let y = 0; y < sampleCanvas.height; y += spacing) {

        for (let x = 0; x < sampleCanvas.width; x += spacing) {

            const index = (y * sampleCanvas.width + x) * 4;

            const red = pixels[index];
            const green = pixels[index + 1];
            const blue = pixels[index + 2];
            const alpha = pixels[index + 3];

            if (alpha > 100) {

                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 1.5 + 0.3;

                particles.push({
                    x: rect.left - canvasRect.left + x,
                    y: rect.top - canvasRect.top + y,
                    red: red,
                    green: green,
                    blue: blue,
                    alpha: alpha / 255,
                    radius: Math.random() * 1.2 + 0.5,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    startX: rect.left - canvasRect.left + x,
                    startY: rect.top - canvasRect.top + y,

                    targetX: Math.random(),
                    targetY: Math.random(),

                    delay: Math.random() * 0.25,
                });

            }

        }

    }

    console.log("Particles created:", particles.length);
}


function animateParticles() {

    const startTime = performance.now();
    const duration = 4500;
    let lastTime = startTime;

    function frame(currentTime) {

        const deltaTime = Math.min(
        (currentTime - lastTime) / 1000,
        0.05
        );

        lastTime = currentTime;

        const elapsed = currentTime - startTime;

        const progress = Math.min(
            elapsed / duration, 1
        );

        drawSky();

        const nightProgress = smoothstep(

        Math.max(0, (progress - 0.25) / 0.75)

        );

        drawNightSky(nightProgress * 0.27);

        const starProgress = smoothstep(

         Math.max(0, (progress - 0.5) / 0.5)

        );

        drawStars(currentTime, starProgress);
        drawHeart(currentTime);

        if (progress >= 1) {
          
       if (infinityStartedAt === null) {


         universeReady = true;

         drawConstellations(currentTime);

         drawWanderers(currentTime);

         drawVinyl(currentTime);

         drawSurfboardRide(currentTime);

         drawMountainMoment(currentTime);

         } else {

        drawInfinityMoment(currentTime);

      }

        }


        particles.forEach(function (particle) {

            const localProgress = Math.max(
                0,
                (progress - particle.delay) /
                (1 - particle.delay)
            );

            const eased = smoothstep(localProgress);

            particle.x = lerp(
                particle.startX,
                particle.targetX * canvas.width,
                eased
            );

            particle.y = lerp(
                particle.startY,
                particle.targetY * canvas.height,
                eased
            );
            const colourMix = eased * 0.12;

            const red = lerp(particle.red, 255, colourMix);
            const green = lerp(particle.green, 230, colourMix);
            const blue = lerp(particle.blue, 208, colourMix);

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(
                ${red},
                ${green},
                ${blue},
                ${particle.alpha}
            )`;

            ctx.fill();

        });

        const oceanProgress = smoothstep(
        Math.max(0, (progress - 0.75) / 0.25)
        );

        drawOcean(oceanProgress);
        drawRipples(currentTime, oceanProgress);
        
        boats.forEach(function (boat) {

            drawBoatReflection(
                boat,
                currentTime,
                oceanProgress
            );

            drawCatamaran(
                boat,
                currentTime,
                oceanProgress
            );

        });

        if (universeReady && infinityStartedAt === null) {

            drawSailingCatamaran(currentTime);

        }

        drawShoreline(currentTime, oceanProgress);



        if (progress >= 1) {

        if (nextShootingStar === null) {
            nextShootingStar = currentTime + 2500;
        }

        if (currentTime >= nextShootingStar) {

            createShootingStar();
            setTimeout(inviteKiss, 1500);

            nextShootingStar =
                currentTime + 5000 + Math.random() * 5000;
        }

        drawShootingStars(deltaTime);
        }

        requestAnimationFrame(frame);

        

    }

    requestAnimationFrame(frame);
}

function lerp(start, end, progress) {
    return start + (end - start) * progress;
}

function smoothstep(t) {
    return t * t * (3 - 2 * t);
}

/* =========================
   NIGHT SKY
========================= */

function drawNightSky(opacity) {

    const gradient = ctx.createLinearGradient(
        0,
        0,
        0,
        canvas.height
    );

    gradient.addColorStop(0, "#080D20");
    gradient.addColorStop(0.4, "#17223D");
    gradient.addColorStop(0.75, "#382B50");
    gradient.addColorStop(1, "#75364E");

    ctx.save();

    ctx.globalAlpha = opacity;
    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.restore();
}

/* =========================
   NATURAL STARS
========================= */

const stars = [];

function createStars() {

    stars.length = 0;

    for (let i = 0; i < 520; i++) {

        stars.push({
            x: Math.random(),
            y: Math.random() * 0.78,

            radius: 0.35 + Math.pow(Math.random(), 4) * 1.6,

            brightness: Math.random() * 0.55 + 0.35,

            phase: Math.random() * Math.PI * 2,

            speed: Math.random() * 1.5 + 0.5
        });

    }
}

createStars();

function drawStars(time, opacity = 1) {

    ctx.save();

    ctx.fillStyle = "#FFF0D9";

    stars.forEach(function (star) {

        const twinkle = Math.sin(
            time * 0.001 * star.speed * 1.4
            + star.phase
        ) * 0.40;

        ctx.globalAlpha = Math.max(
            0.08,
            Math.min(1, star.brightness + twinkle)
        ) * opacity;

        ctx.beginPath();

        ctx.arc(
            star.x * canvas.width,
            star.y * canvas.height,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.restore();
}

/* =========================
   SHOOTING STARS
========================= */

const shootingStars = [];

let nextShootingStar = null;

function createShootingStar() {

    shootingStars.push({

        x: canvas.width * (0.3 + Math.random() * 0.65),

        y: canvas.height * (0.04 + Math.random() * 0.25),

        vx: -450,

        vy: 225,

        length: 110,

        age: 0,

        lifespan: 1.5

    });

}

function drawShootingStars(deltaTime) {

    ctx.save();

    shootingStars.forEach(function (star) {

        star.x += star.vx * deltaTime;
        star.y += star.vy * deltaTime;

        star.age += deltaTime;

        const opacity =
            Math.min(1, star.age * 8) *
            Math.max(0, 1 - star.age / star.lifespan);

        const trailLength = Math.min(
            star.length,
            star.age * Math.abs(star.vx)
        );

        const tailX = star.x + trailLength;
        const tailY = star.y - trailLength * 0.5;

        const gradient = ctx.createLinearGradient(
            star.x,
            star.y,
            tailX,
            tailY
        );

        gradient.addColorStop(
            0, `rgba(255, 244, 222, ${opacity})`
        );

        gradient.addColorStop(
            1, "rgba(255, 210, 190, 0)"
        );

        ctx.beginPath();

        ctx.moveTo(star.x, star.y);
        ctx.lineTo(tailX, tailY);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";

        ctx.stroke();

        ctx.beginPath();

        ctx.arc(star.x, star.y, 1.8, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255, 250, 230, ${opacity})`;

        ctx.fill();

    });

    ctx.restore();

    for (let i = shootingStars.length - 1; i >= 0; i--) {

        if (shootingStars[i].age >= shootingStars[i].lifespan) {

            shootingStars.splice(i, 1);

        }
    }
}/* =========================
   ISLAND ENVIRONMENT
========================= */

const horizonPosition = 0.75;

function drawOcean(opacity = 1) {

    const horizon = canvas.height * horizonPosition;

    const gradient = ctx.createLinearGradient(
        0,
        horizon,
        0,
        canvas.height
    );

    gradient.addColorStop(0, "#493044");
    gradient.addColorStop(0.3, "#2C2338");
    gradient.addColorStop(1, "#131522");

    ctx.save();

    ctx.globalAlpha = opacity;
    ctx.fillStyle = gradient;

    ctx.fillRect(
        0,
        horizon,
        canvas.width,
        canvas.height - horizon
    );

    ctx.restore();
}

/* =========================
   WATER RIPPLES
========================= */

const ripples = [];

function createRipples() {

    for (let i = 0; i < 100; i++) {

        ripples.push({

            x: Math.random(),

            depth: Math.random(),

            width: Math.random(),

            phase: Math.random() * Math.PI * 2

        });

    }
}

createRipples();

function drawRipples(time, opacity = 1) {

    const horizon = canvas.height * horizonPosition;

    const oceanHeight = canvas.height - horizon;

    ctx.save();

    ctx.beginPath();

    ctx.rect(
        0,
        horizon,
        canvas.width,
        oceanHeight
    );

    ctx.clip();

    ripples.forEach(function (ripple) {

        const wave = Math.sin(
            time * 0.001 * 0.8 + ripple.phase
        );

        const x =
            ripple.x * canvas.width + wave * 7;

        const y =
            horizon + ripple.depth * oceanHeight;

        const width =
            (5 + ripple.width * 30) *
            (0.3 + ripple.depth);

        const brightness =
            0.22 *
            (0.3 + ripple.width * 0.7) *
            (0.75 + wave * 0.25);

        ctx.globalAlpha = brightness * opacity;

        ctx.strokeStyle = "#DB99AC";

        ctx.lineWidth = 0.6 + ripple.depth * 0.7;

        ctx.beginPath();

        ctx.moveTo(x, y);

        ctx.quadraticCurveTo(
            x + width / 2,
            y + wave * 2 * ripple.depth,
            x + width,
            y
        );

        ctx.stroke();

    });

    ctx.restore();
}

/* =========================
   CATAMARANS
========================= */

const boats = [

    {
        x: 0.74,
        depth: 0.15,
        scale: 0.90,
        phase: 0
    },

    {
        x: 0.23,
        depth: 0.05,
        scale: 0.35,
        phase: 2.4
    }

];

function drawCatamaran(boat, time, opacity = 1) {

    const horizon = canvas.height * horizonPosition;

    const oceanHeight = canvas.height - horizon;

    const bobbing = Math.sin(
        time * 0.0008 + boat.phase
    ) * 2;

    const x = boat.x * canvas.width;

    const y =
        horizon +
        boat.depth * oceanHeight +
        bobbing;

    ctx.save();

    ctx.globalAlpha = opacity;

    ctx.translate(x, y);

    ctx.scale(boat.scale, boat.scale);

    ctx.rotate(
        Math.sin(time * 0.0006 + boat.phase) * 0.012
    );

    // Twin hulls

        ctx.fillStyle = "#100E19";

        ctx.beginPath();

        ctx.moveTo(-30, 0);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-8, 7);
        ctx.lineTo(-23, 7);

        ctx.closePath();
        ctx.fill();

        ctx.beginPath();

        ctx.moveTo(2, 0);
        ctx.lineTo(30, 0);
        ctx.lineTo(23, 7);
        ctx.lineTo(8, 7);

        ctx.closePath();
        ctx.fill();

        // Connecting deck

        ctx.fillRect(-24, -4, 48, 5);

            
            // Cabin

        ctx.beginPath();

        ctx.moveTo(-17, -4);
        ctx.lineTo(-12, -13);
        ctx.lineTo(13, -13);
        ctx.lineTo(19, -4);

        ctx.closePath();
        ctx.fill();

        // Mast

        ctx.strokeStyle = "#15111D";
        ctx.lineWidth = 1.6;

        ctx.beginPath();

        ctx.moveTo(0, -12);
        ctx.lineTo(0, -61);

        ctx.stroke();

        // Main sail

        ctx.fillStyle = "#493447";

        ctx.beginPath();

        ctx.moveTo(-2, -59);
        ctx.quadraticCurveTo(-13, -30, -24, -15);
        ctx.lineTo(-2, -15);

        ctx.closePath();
        ctx.fill();

        // Second sail

        ctx.fillStyle = "#362A3E";

        ctx.beginPath();

        ctx.moveTo(3, -46);
        ctx.quadraticCurveTo(16, -29, 24, -15);
        ctx.lineTo(3, -15);

        ctx.closePath();
        ctx.fill();

        // Cabin lights

        ctx.fillStyle = "#F9CD85";

        ctx.globalAlpha = opacity * 0.85;

        for (let i = 0; i < 3; i++) {

            ctx.fillRect(
                -10 + i * 8,
                -10,
                5,
                3
            );

        }

        // Mast light

        ctx.beginPath();

        ctx.arc(0, -61, 1.3, 0, Math.PI * 2);

        ctx.fill();

        ctx.restore();
    }

    /* =========================
   BOAT REFLECTIONS
========================= */

function drawBoatReflection(boat, time, opacity = 1) {

    const horizon = canvas.height * horizonPosition;

    const oceanHeight = canvas.height - horizon;

    const x = boat.x * canvas.width;

    const y =
        horizon + boat.depth * oceanHeight;

    ctx.save();

    ctx.strokeStyle = "#F9CD85";

    ctx.lineWidth = 1;

    ctx.lineCap = "round";

    for (let i = 0; i < 14; i++) {

        const depth = i / 14;

        const wave = Math.sin(
            time * 0.001 + i * 0.8 + boat.phase
        );

        const reflectionX =
            x + wave * 4 * boat.scale;

        const reflectionY =
            y + (8 + depth * 35) * boat.scale;

        const width =
            (3 + depth * 12) *
            boat.scale * 1.2;

        ctx.globalAlpha =
            opacity *
            0.35 *
            (1 - depth) *
            (0.7 + wave * 0.3);

        ctx.beginPath();

        ctx.moveTo(
            reflectionX - width,
            reflectionY
        );

        ctx.lineTo(
            reflectionX + width,
            reflectionY
        );

        ctx.stroke();

    }

    ctx.restore();
}

/* =========================
   SHORELINE
========================= */

function drawShoreline(time, opacity = 1) {

    const w = canvas.width;
    const h = canvas.height;

    const movement = Math.sin(
        time * 0.0007
    ) * 4;

    const y = h * 0.93 + movement;

    ctx.save();

    ctx.globalAlpha = opacity;

    const gradient = ctx.createLinearGradient(
        0, y - 10,
        0, h
    );

    gradient.addColorStop(0, "#57404A");
    gradient.addColorStop(0.4, "#352832");
    gradient.addColorStop(1, "#201923");

    ctx.fillStyle = gradient;

    ctx.beginPath();

    ctx.moveTo(0, y);

    ctx.bezierCurveTo(
        w * 0.3, y - 9,
        w * 0.65, y + 10,
        w, y - 4
    );

    ctx.lineTo(w, h);
    ctx.lineTo(0, h);

    ctx.closePath();

    ctx.fill();

    // Gentle sea foam

    ctx.beginPath();

    ctx.moveTo(0, y - 3);

    ctx.bezierCurveTo(
        w * 0.3, y - 12,
        w * 0.65, y + 7,
        w, y - 7
    );

    ctx.strokeStyle = "#DBB9BC";

    ctx.globalAlpha = opacity * 0.25;

    ctx.lineWidth = 1.2;

    ctx.stroke();

    ctx.restore();
}

/* =========================
   SHOOTING STAR KISSES
========================= */

const kissMoment =
    document.getElementById("kissMoment");

const kissMessage =
    document.getElementById("kissMessage");

const kissButton =
    document.getElementById("kissButton");

let kissCount = 0;

let kissInvitationActive = false;

let lastKissInvitation = null;

const kissCooldown = 105000;

function inviteKiss() {

    if (kissInvitationActive) return;

    const now = performance.now();

    const isFirstInvitation =
        lastKissInvitation === null;

    if (!isFirstInvitation) {

        if (now - lastKissInvitation < kissCooldown) return;

        if (Math.random() > 0.25) return;

    }
        kissMoment.classList.toggle(
            "subtle",
            !isFirstInvitation
        );

    lastKissInvitation = now;

    kissInvitationActive = true;

    kissMessage.textContent =
    isFirstInvitation
        ? "You know what that means..."
        : "";

    kissButton.textContent =
        isFirstInvitation
            ? "Muah ♡"
            : "♡";

    kissButton.disabled = false;

    kissMoment.classList.add("visible");
    if (!isFirstInvitation) {

    const invitationTime = now;

    setTimeout(function () {

        if (
            lastKissInvitation === invitationTime &&
            kissInvitationActive &&
            !kissButton.disabled
        ) {

            kissMoment.classList.remove("visible");

            kissButton.disabled = true;

            kissInvitationActive = false;
        }

    }, 15000);
}
}

kissButton.addEventListener("click", function () {

    kissCount++;
    createHeart();

    kissMessage.textContent =
    kissCount === 1
        ? "Infinite kisses hehe :)"
        : "Muah! ♡";
    kissButton.disabled = true;

    setTimeout(function () {

        kissMoment.classList.remove("visible");

        setTimeout(function () {

            kissInvitationActive = false;

        }, 1500);

    }, 3000);

});

/* =========================
   HEART CONSTELLATION
========================= */

const heartParticles = [];

let heartStartTime = null;

const heartGatherDuration = 2500;

const heartHoldDuration = 3000;

const heartReleaseDuration = 3000;

function createHeart() {

    heartParticles.length = 0;

    const count = 100;

    for (let i = 0; i < count; i++) {

        const t = (i / count) * Math.PI * 2;

        const heartX =
            16 * Math.pow(Math.sin(t), 3);

        const heartY =
            13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

        heartParticles.push({

            startX: Math.random(),

            startY: Math.random() * 0.75,

            targetX: heartX,

            targetY: heartY,

            radius: Math.random() * 0.9 + 0.7

        });

    }

    heartStartTime = performance.now();
}

function drawHeart(currentTime) {

    if (heartStartTime === null) return;

    const elapsed = currentTime - heartStartTime;

    const totalDuration =
        heartGatherDuration +
        heartHoldDuration +
        heartReleaseDuration;

    if (elapsed >= totalDuration) {

        heartStartTime = null;

        heartParticles.length = 0;

        return;
    }

    let progress;

    if (elapsed < heartGatherDuration) {

        progress = smoothstep(
            elapsed / heartGatherDuration
        );

    } else if (
        elapsed < heartGatherDuration + heartHoldDuration
    ) {

        progress = 1;

    } else {

        progress = 1 - smoothstep(

            (elapsed - heartGatherDuration
            - heartHoldDuration)
            / heartReleaseDuration

        );
    }

    const scale = Math.min(
        5,
        canvas.width / 42,
        canvas.height / 60
    );

    const centreX = canvas.width * 0.5;

    const centreY = canvas.height * 0.35;

    ctx.save();

    ctx.fillStyle = "#FFD2DF";

    ctx.globalAlpha = Math.min(
        1,
        elapsed / 500,
        (totalDuration - elapsed) / 500
    );

    heartParticles.forEach(function (particle) {

        const x = lerp(

            particle.startX * canvas.width,

            centreX + particle.targetX * scale,

            progress

        );

        const y = lerp(

            particle.startY * canvas.height,

            centreY - particle.targetY * scale,

            progress

        );

        ctx.beginPath();

        ctx.arc(
            x, y,
            particle.radius,
            0, Math.PI * 2
        );

        ctx.fill();

    });

    ctx.restore();
}
/* =========================
   CELESTIAL GEOMETRY
========================= */

function circlePath(radius, count = 24) {

    const points = [];

    for (let i = 0; i <= count; i++) {

        const t = i / count * Math.PI * 2;

        points.push([
            radius * Math.cos(t),
            radius * Math.sin(t)
        ]);

    }

    return points;
}

function infinityPath(count = 40) {

    const points = [];

    for (let i = 0; i <= count; i++) {

        const t = i / count * Math.PI * 2;

        points.push([
            48 * Math.sin(t),
            24 * Math.sin(2 * t)
        ]);

    }

    return points;
}
/* =========================
   CELESTIAL ATLAS
========================= */

const constellations = [

    {
    id: "catamaran",

    name: "The Catamaran",

    x: 0.18,
    y: 0.30,

    discovered: false,

    discoveredAt: null,

    paths: [

        // Left hull
        [
            [-40, 18],
            [-5, 18],
            [-13, 30],
            [-31, 30],
            [-40, 18]
        ],

        // Right hull
        [
            [5, 18],
            [40, 18],
            [31, 30],
            [13, 30],
            [5, 18]
        ],

        // Connecting deck
        [
            [-40, 18],
            [40, 18]
        ],

        // Mast and main sail
        [
            [0, 18],
            [0, -55],
            [-31, 10],
            [0, 10]
        ],

        // Second sail
        [
            [0, -42],
            [31, 10],
            [0, 10]
        ]

        ]
    },

    {
        id: "vinyl",
        name: "The Vinyl",
        x: 0.36,
        y: 0.15,
        discovered: false,
        discoveredAt: null,

        paths: [

            circlePath(36, 24),

            circlePath(12, 16),

            [[0, 0]]

        ]
    },


    {
        id: "wanderers",
        name: "The Two Wanderers",
        x: 0.52,
        y: 0.30,
        discovered: false,
        discoveredAt: null,
        paths: [

            // First wanderer
            [[-28, -36]],

            [
                [-28, -27],
                [-23, -8],
                [-29, 15],
                [-41, 35]
            ],

            [[-29, 15], [-12, 35]],

            // Their joined hands
            [
                [-43, 1],
                [-23, -8],
                [0, 4],
                [23, -8],
                [43, 1]
            ],

            // Second wanderer
            [[28, -36]],

            [
                [28, -27],
                [23, -8],
                [29, 15],
                [12, 35]
            ],

            [[29, 15], [41, 35]]

        ]
    },

    {
    id: "surfer",
    name: "The Surfboard",

    x: 0.85,
    y: 0.29,

    discovered: false,
    discoveredAt: null,

    paths: [
        [
            [25, -41],
            [10, -35],
            [-6, -21],
            [-19, -2],
            [-26, 18],
            [-28, 34],
            [-18, 40],
            [-5, 31],
            [10, 16],
            [22, -4],
            [27, -24],
            [25, -41]
        ],

        [
            [25, -41],
            [-23, 37]
        ]
    ]
},

    {
        id: "mountains",
        name: "The Mountains",
        x: 0.19,
        y: 0.58,
        discovered: false,
        discoveredAt: null,
        paths: [

            [
                [-50, 32],
                [-22, -20],
                [-3, 7],
                [20, -40],
                [52, 32],
                [-50, 32]
            ],

            // Snow-covered peaks
            [[-32, -1], [-22, -9], [-13, -3]],

            [[8, -15], [20, -25], [32, -15]]

        ]
    },

    {
        id: "tasoulakis",
        name: "Tasoulakis",
        x: 0.67,
        y: 0.58,
        discovered: false,
        discoveredAt: null,
        wiggleAt: null,
        paths: [

    // Body, head, spikes and tail
    [
        [-14, -18],
        [-28, -23],
        [-31, -36],
        [-23, -47],
        [-8, -51],
        [8, -45],
        [16, -32],
        [13, -16],
        [11, -1],
        [22, 4],
        [17, 11],
        [29, 18],
        [23, 24],
        [33, 31],
        [27, 37],
        [40, 48],
        [22, 44],
        [17, 53],
        [3, 53],
        [-2, 43],
        [-17, 46],
        [-27, 34],
        [-25, 17],
        [-14, -3],
        [-14, -18]
    ],

    // Little belly
    [
        [-14, -18],
        [-2, -16],
        [4, -5],
        [-5, 10],
        [2, 32],
        [-8, 43],
        [-17, 39],
        [-24, 26]
    ],

    // Tiny arms
    [[9, 7], [17, 12], [13, 24], [6, 21]],

    [[-21, 0], [-28, 4], [-26, 13]],

    // Eye
    [[5, -36]]

    ]
    },

    {
        id: "infinity",
        name: "Infinity",
        x: 0.50,
        y: 0.48,
        discovered: false,
        discoveredAt: null,
        locked: true,
        paths: [

    infinityPath(40)

    ]
    }
];
let universeReady = false;

const constellationHitRadius = 24;

 function drawConstellations(time) {

    constellations.forEach(function (constellation, index) {

        if (constellation.locked) return;
        drawConstellationShape(constellation, time);

        const x = constellation.x * canvas.width;

        const y = constellation.y * canvas.height;

        const pulse = 0.65 + Math.sin(
            time * 0.002 + index * 1.7
        ) * 0.25;

        ctx.save();

        // Soft outer glow

        const glow = ctx.createRadialGradient(
            x, y, 0,
            x, y, 12
        );

        glow.addColorStop(
            0, "rgba(255, 224, 191, 0.3)"
        );

        glow.addColorStop(
            1, "rgba(255, 224, 191, 0)"
        );

        ctx.globalAlpha = pulse;

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(x, y, 12, 0, Math.PI * 2);

        ctx.fill();

        // Central discovery star

        ctx.fillStyle = constellation.discovered

        ? "#FFAFC9"

        : "#FFE0BF";

        ctx.beginPath();

        ctx.arc(x, y, 2.5, 0, Math.PI * 2);

        ctx.fill();

        ctx.restore();

    });
}

function discoverConstellation(constellation) {

    if (constellation.locked) return;
    if (infinityStartedAt !== null) return;

if (constellation.id === "infinity") {

    constellation.discovered = true;

    constellation.discoveredAt =
        performance.now();

    infinityStartedAt =
        constellation.discoveredAt;

    createInfinityParticles();

    return;

}
    if (constellation.id === "tasoulakis") {

    constellation.wiggleAt = performance.now();

    

    }
   constellation.discoveredAt = performance.now();

    constellation.discovered = true;

    console.log(
        "Discovered:",
        constellation.name
    );

    const allDiscovered = constellations
        .filter(c => c.id !== "infinity")
        .every(c => c.discovered);

    if (allDiscovered) {

        const infinity = constellations.find(
            c => c.id === "infinity"
        );

        infinity.locked = false;

    }
}/* =========================
   CONSTELLATION HIT DETECTION
========================= */

function getConstellationAt(pointerX, pointerY) {
    

    let nearest = null;

    let nearestDistance = constellationHitRadius;

    constellations.forEach(function (constellation) {

        if (constellation.locked) return;

        const starX = constellation.x * canvas.width;

        const starY = constellation.y * canvas.height;

        const distance = Math.hypot(

            pointerX - starX,

            pointerY - starY

        );

        if (distance <= nearestDistance) {

            nearest = constellation;

            nearestDistance = distance;

        }

    });

    return nearest;
}

function getPointerPosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {

        x: (event.clientX - rect.left)
            * (canvas.width / rect.width),

        y: (event.clientY - rect.top)
            * (canvas.height / rect.height)

    };
}

canvas.addEventListener("click", function (event) {

    if (!universeReady) return;

    const pointer = getPointerPosition(event);

    if (infinityStartedAt !== null) {

        const elapsed =
            performance.now() - infinityStartedAt;

        const distance = Math.hypot(

            pointer.x - canvas.width * 0.5,

            pointer.y - getInfinityCentreY()

        );

        if (

            elapsed >= infinitySettings.formationDuration &&

            distance <= 35 &&

            infinityReleaseAt === null

        ) {

            infinityReleaseAt = performance.now();

        }

        return;

    }

    const constellation = getConstellationAt(

        pointer.x,

        pointer.y

    );

    if (constellation) {

        discoverConstellation(constellation);

    }

});

canvas.addEventListener("pointermove", function (event) {

    if (!universeReady) return;

    const pointer = getPointerPosition(event);

    const constellation = getConstellationAt(

        pointer.x,

        pointer.y

    );

    canvas.style.cursor = constellation
        ? "pointer"
        : "default";

});

/* =========================
   CONSTELLATION DRAWING
========================= */

const constellationDrawDuration = 2500;
const constellationHoldDuration = 5000;

const constellationFadeDuration = 3000;

function drawConstellationShape(constellation, time) {

    if (!constellation.paths) return;
    if (constellation.id === "wanderers") return;
    if (constellation.id === "vinyl") return;
    if (constellation.id === "mountains") return;

    const x = constellation.x * canvas.width;

    const y = constellation.y * canvas.height;

    const scale = Math.min(
        1.2,
        canvas.width / 550,
        canvas.height / 450
    );

    let progress = 0;
    let visibility = 0;

    const totalDuration =
        constellationDrawDuration +
        constellationHoldDuration +
        constellationFadeDuration;

    if (constellation.discovered) {

        const elapsed = Math.max(
            0,
            time - constellation.discoveredAt
        );

        if (elapsed < constellationDrawDuration) {

            // Phase 1: Connect the stars

            progress = smoothstep(
                elapsed / constellationDrawDuration
            );

            visibility = 1;

        } else if (
            elapsed < constellationDrawDuration +
            constellationHoldDuration
        ) {

            // Phase 2: Hold the constellation

            progress = 1;
            visibility = 1;

        } else if (elapsed < totalDuration) {

            // Phase 3: Fade into the night sky

            progress = 1;

            visibility = 1 - smoothstep(

                (elapsed -
                constellationDrawDuration -
                constellationHoldDuration)
                / constellationFadeDuration

            );

        }

    }

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(scale, scale);
    if (
    constellation.id === "tasoulakis" &&
    constellation.wiggleAt !== null
) {

    const elapsed =
        time - constellation.wiggleAt;

    const duration = 2000;

    if (elapsed >= 0 && elapsed < duration) {

        const decay = 1 - elapsed / duration;

        const angle =
            Math.sin(elapsed * 0.018) *
            (8 * Math.PI / 180) *
            decay;

        ctx.rotate(angle);

    }

}

    drawConstellationLines(
        constellation.paths,
        progress,
        visibility
    );

    drawConstellationStars(
        constellation.paths,
        progress * visibility
    );

    ctx.restore();

}
function drawConstellationLines(paths, progress, visibility = 1) {

    const segments = [];

    let totalLength = 0;

    paths.forEach(function (path) {

        for (let i = 1; i < path.length; i++) {

            const start = path[i - 1];

            const end = path[i];

            const length = Math.hypot(

                end[0] - start[0],

                end[1] - start[1]

            );

            if (length === 0) continue;

            segments.push({
                start,
                end,
                length
            });

            totalLength += length;

        }

    });

    let remainingLength = totalLength * progress;

    ctx.strokeStyle = "#E7B5CA";

    ctx.globalAlpha = 0.65 * visibility;

    ctx.lineWidth = 0.85;

    ctx.lineCap = "round";

    segments.forEach(function (segment) {

        if (remainingLength <= 0) return;

        const amount = Math.min(

            remainingLength / segment.length,

            1

        );

        const endX = lerp(

            segment.start[0],

            segment.end[0],

            amount

        );

        const endY = lerp(

            segment.start[1],

            segment.end[1],

            amount

        );

        ctx.beginPath();

        ctx.moveTo(
            segment.start[0],
            segment.start[1]
        );

        ctx.lineTo(endX, endY);

        ctx.stroke();

        remainingLength -= segment.length;

    });

}

function drawConstellationStars(paths, progress) {

    const uniquePoints = new Map();

    paths.forEach(function (path) {

        path.forEach(function (point) {

            const key = point.join(",");

            uniquePoints.set(key, point);

        });

    });

    ctx.fillStyle = "#FFF0D9";

    ctx.globalAlpha = 0.3 + progress * 0.7;

    const radius = lerp(0.6, 1.8, progress);

    uniquePoints.forEach(function (point) {

        ctx.beginPath();

        ctx.arc(

            point[0],

            point[1],

            radius,

            0,

            Math.PI * 2

        );

        ctx.fill();

    });

}

/* =========================
   THE TWO WANDERERS
========================= */

function drawWanderer(
    x, y, direction, time, walking, reach
) {

    const stride =
        Math.sin(time * 0.009) * 12 * walking;

    ctx.save();

    ctx.translate(x, y);

    ctx.strokeStyle = "#E7B5CA";
    ctx.fillStyle = "#FFF0D9";
    ctx.lineWidth = 1;

    // Head

    ctx.beginPath();

    ctx.arc(0, -35, 4, 0, Math.PI * 2);

    ctx.stroke();

    // Body

    drawWandererPath([
        [0, -28],
        [0, 0]
    ]);

    // First leg

    drawWandererPath([
        [0, 0],
        [-stride, 15],
        [-stride * 1.6, 30]
    ]);

    // Second leg

    drawWandererPath([
        [0, 0],
        [stride, 15],
        [stride * 1.6, 30]
    ]);

    // Outer arm

    drawWandererPath([
        [0, -20],
        [-direction * 10, -7],
        [-direction * 13, 5]
    ]);

    // Arm reaching towards the other person

    drawWandererPath([
        [0, -20],
        [direction * (10 + reach * 3), -8],
        [direction * (13 + reach * 11),
         5 - reach * 9]
    ]);

    ctx.restore();

}

function drawWandererPath(points) {

    ctx.beginPath();

    points.forEach(function (point, index) {

        if (index === 0) {

            ctx.moveTo(point[0], point[1]);

        } else {

            ctx.lineTo(point[0], point[1]);

        }

    });

    ctx.stroke();

    points.forEach(function (point) {

        ctx.beginPath();

        ctx.arc(
            point[0],
            point[1],
            1.3,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

}

function drawWanderers(time) {

    const wanderers = constellations.find(
        c => c.id === "wanderers"
    );

    if (!wanderers.discovered) return;

    const elapsed = Math.max(
        0,
        time - wanderers.discoveredAt
    );

    const duration = 13000;

    if (elapsed >= duration) return;

    const movement = smoothstep(

        Math.max(
            0,
            Math.min(1, (elapsed - 1000) / 5000)
        )

    );

    const scale = Math.min(
        1.2,
        canvas.width / 550,
        canvas.height / 450
    );

    const distance = lerp(
        canvas.width * 0.32,
        24 * scale,
        movement
    );

    const centreX = canvas.width * 0.5;
    const centreY = canvas.height * 0.40;

    const walking =
        elapsed > 1000 && elapsed < 6000
            ? Math.sin(Math.PI * movement)
            : 0;

    const reach = smoothstep(

        Math.max(
            0,
            Math.min(1, (elapsed - 6000) / 1200)
        )

    );

    const opacity =
        Math.min(1, elapsed / 1000) *
        (1 - smoothstep(
            Math.max(
                0,
                Math.min(1, (elapsed - 10000) / 3000)
            )
        ));

    ctx.save();

    ctx.globalAlpha = opacity;

    // First wanderer

    ctx.save();

    ctx.translate(centreX - distance, centreY);
    ctx.scale(scale, scale);

    drawWanderer(
        0, 0, 1, time, walking, reach
    );

    ctx.restore();

    // Second wanderer

    ctx.save();

    ctx.translate(centreX + distance, centreY);
    ctx.scale(scale, scale);

    drawWanderer(
        0, 0, -1, time + 350, walking, reach
    );

    ctx.restore();

    ctx.restore();

}

/* =========================
   THE SAILING CATAMARAN
========================= */

function drawSailingCatamaran(time) {

    const constellation = constellations.find(
        c => c.id === "catamaran"
    );

    if (!constellation.discovered) return;

    const elapsed =
        time - constellation.discoveredAt;

    const delay = constellationDrawDuration;

    const duration = 15000;

    const sailingTime = elapsed - delay;

    if (
        sailingTime < 0 ||
        sailingTime >= duration
    ) return;

    const progress = sailingTime / duration;

    const boat = {

        x: lerp(-0.12, 1.12, progress),

        depth: 0.40,

        scale: 0.90,

        phase: 1.5

    };

    const opacity =
        Math.min(1, sailingTime / 2000) *
        Math.min(1, (duration - sailingTime) / 2000);

    drawBoatWake(boat, time, opacity);

    drawBoatReflection(boat, time, opacity);

    drawCatamaran(boat, time, opacity);

}

function drawBoatWake(boat, time, opacity) {

    const horizon =
        canvas.height * horizonPosition;

    const oceanHeight =
        canvas.height - horizon;

    const x = boat.x * canvas.width;

    const y =
        horizon + boat.depth * oceanHeight;

    ctx.save();

    ctx.strokeStyle = "#F9CD85";

    ctx.lineWidth = 0.8;

    ctx.lineCap = "round";

    for (let i = 0; i < 24; i++) {

        const distance = i / 24;

        const wave = Math.sin(
            time * 0.002 + i * 0.7
        );

        const wakeX = x - 25 - i * 4;

        const wakeY = y + 5 + wave * 2;

        ctx.globalAlpha =
            opacity *
            0.25 *
            (1 - distance);

        ctx.beginPath();

        ctx.moveTo(wakeX, wakeY);

        ctx.lineTo(
            wakeX - 6,
            wakeY + distance * 3
        );

        ctx.stroke();

    }

    ctx.restore();

}

/* =========================
   THE CELESTIAL VINYL
========================= */

function drawVinyl(time) {

    const vinyl = constellations.find(
        c => c.id === "vinyl"
    );

    if (!vinyl.discovered) return;

    const elapsed = Math.max(
        0,
        time - vinyl.discoveredAt
    );

    const duration = 14000;

    if (elapsed >= duration) return;

    const x = vinyl.x * canvas.width;
    const y = vinyl.y * canvas.height;

    const scale = Math.min(
        1.2,
        canvas.width / 550,
        canvas.height / 450
    );

    const appearance = smoothstep(
        Math.min(1, elapsed / 2500)
    );

    const disappearance = 1 - smoothstep(
        Math.max(
            0,
            Math.min(1, (elapsed - 11000) / 3000)
        )
    );

    const opacity =
        appearance * disappearance;

    const rpm = 33.333;

    const rotation =
        Math.max(0, elapsed - 2500)
        / 1000
        * (rpm / 60)
        * Math.PI * 2;

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(scale, scale);

    drawVinylWaves(elapsed, opacity);

    ctx.rotate(rotation);

    drawVinylDisc(appearance, opacity);

    ctx.restore();

}

function drawVinylDisc(appearance, opacity) {

    ctx.save();

    const radius = 48;

    // Outer ring and grooves

    for (let i = 0; i < 5; i++) {

        ctx.globalAlpha =
            opacity * (i === 0 ? 0.85 : 0.23);

        ctx.strokeStyle = "#E7B5CA";

        ctx.lineWidth = 0.8;

        ctx.beginPath();

        ctx.arc(
            0, 0,
            radius - i * 7,
            0,
            Math.PI * 2 * appearance
        );

        ctx.stroke();

    }

    // Stars around the record

    ctx.fillStyle = "#FFF0D9";

    ctx.globalAlpha = opacity;

    for (let i = 0; i < 24; i++) {

        const angle =
            i / 24 * Math.PI * 2;

        const x = Math.cos(angle) * radius;

        const y = Math.sin(angle) * radius;

        ctx.beginPath();

        ctx.arc(x, y, 1.3, 0, Math.PI * 2);

        ctx.fill();

    }

    // Centre label

    ctx.fillStyle = "#B86891";

    ctx.beginPath();

    ctx.arc(0, 0, 13, 0, Math.PI * 2);

    ctx.fill();

    // Centre hole

    ctx.fillStyle = "#FFF0D9";

    ctx.beginPath();

    ctx.arc(0, 0, 2, 0, Math.PI * 2);

    ctx.fill();

    // Golden highlights

    ctx.strokeStyle = "#F9CD85";

    ctx.lineWidth = 1.5;

    ctx.beginPath();

    ctx.arc(0, 0, 40, 0.3, 1.5);

    ctx.stroke();

    ctx.beginPath();

    ctx.arc(0, 0, 33, 3.4, 4.5);

    ctx.stroke();

    ctx.restore();

}

function drawVinylWaves(elapsed, opacity) {

    if (elapsed < 2500) return;

    ctx.save();

    const intensity = 0.5;

    const waveTime = (elapsed - 2500) / 1000;

    ctx.strokeStyle = "#E7B5CA";

    ctx.lineWidth = 0.8;

    for (let i = 0; i < 4; i++) {

        const progress =
            (waveTime * 0.5 + i / 4) % 1;

        const radius =
            48 + progress * 65;

        ctx.globalAlpha =
            opacity *
            (1 - progress) *
            intensity *
            0.4;

        ctx.beginPath();

        ctx.arc(
            0, 0,
            radius,
            0,
            Math.PI * 2
        );

        ctx.stroke();

    }

    ctx.restore();

}

/* =========================
   RIDING THE STARS
========================= */

function drawSurfboardRide(time) {

    const surfer = constellations.find(
        c => c.id === "surfer"
    );

    if (!surfer.discovered) return;

    const elapsed =
        time - surfer.discoveredAt;

    const delay = 2500;

    const duration = 13000;

    const rideTime = elapsed - delay;

    if (
        rideTime < 0 ||
        rideTime >= duration
    ) return;

    const progress = Math.min(
        1,
        rideTime / 10000
    );

    const w = canvas.width;
    const h = canvas.height;

    const amplitude = 25;

    const frequency = Math.PI * 4 / w;

    const phase = rideTime / 1000 * 1.2;

    const centreY = h * 0.42;

    const opacity =
        smoothstep(
            Math.min(1, rideTime / 1500)
        ) *
        (1 - smoothstep(
            Math.max(
                0,
                (rideTime - 10000) / 3000
            )
        ));

    function waveY(x) {

        return centreY +
            amplitude *
            Math.sin(frequency * x - phase);

    }

    ctx.save();

    ctx.strokeStyle = "#E7B5CA";

    ctx.lineWidth = 0.8;

    // Three layers of celestial waves

    for (let layer = 0; layer < 3; layer++) {

        ctx.globalAlpha =
            opacity * (0.45 - layer * 0.12);

        ctx.beginPath();

        for (let x = 0; x <= w; x += 3) {

            const y = waveY(x) + layer * 9;

            if (x === 0) {

                ctx.moveTo(x, y);

            } else {

                ctx.lineTo(x, y);

            }

        }

        ctx.stroke();

    }

    // Stars along the wave

    ctx.fillStyle = "#FFF0D9";

    for (let i = 0; i < 100; i++) {

        const x = i / 99 * w;

        ctx.globalAlpha =
            opacity *
            (0.4 + 0.4 *
                Math.pow(
                    Math.sin(i + time * 0.002),
                    2
                )
            );

        ctx.beginPath();

        ctx.arc(
            x,
            waveY(x),
            0.7 + i % 3 * 0.25,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

    // Surfboard position

    const boardX = lerp(
        w * 0.1,
        w * 0.9,
        progress
    );

    const boardY = waveY(boardX);

    // Derivative of the sine wave

    const slope =
        amplitude *
        frequency *
        Math.cos(
            frequency * boardX - phase
        );

    const angle = Math.atan(slope);

    drawCelestialSurfboard(
        boardX,
        boardY - 8,
        angle,
        opacity
    );

    ctx.restore();

}

function drawCelestialSurfboard(
    x, y, angle, opacity
) {

    const scale = Math.min(
        1.2,
        canvas.width / 550,
        canvas.height / 450
    );

    ctx.save();

    ctx.translate(x, y);

    ctx.rotate(angle);

    ctx.scale(scale, scale);

    ctx.globalAlpha = opacity;

    ctx.strokeStyle = "#E7B5CA";

    ctx.fillStyle = "#FFF0D9";

    ctx.lineWidth = 1.3;

    const points = [

        [-27, 0],
        [-20, -5],
        [0, -7],
        [20, -5],
        [27, 0],
        [20, 5],
        [0, 7],
        [-20, 5],
        [-27, 0]

    ];

    drawWandererPath(points);

    // Central stringer

    ctx.beginPath();

    ctx.moveTo(-25, 0);

    ctx.lineTo(25, 0);

    ctx.stroke();

    ctx.restore();

}

/* =========================
   MOUNTAINS OF STARDUST
========================= */

const mountainPeaks = [

    [0.08, 0.64],
    [0.18, 0.48],
    [0.25, 0.53],
    [0.37, 0.28],
    [0.45, 0.43],
    [0.50, 0.36],
    [0.57, 0.48],
    [0.68, 0.22],
    [0.77, 0.39],
    [0.82, 0.35],
    [0.94, 0.64]

];

const mountainParticles = [];

function getMountainRidge(x) {

    for (let i = 1; i < mountainPeaks.length; i++) {

        const left = mountainPeaks[i - 1];

        const right = mountainPeaks[i];

        if (x <= right[0]) {

            const progress =
                (x - left[0]) /
                (right[0] - left[0]);

            return lerp(
                left[1],
                right[1],
                progress
            );

        }

    }

    return 0.64;

}

function createMountainParticles() {

    mountainParticles.length = 0;

    const count = 450;

    for (let i = 0; i < count; i++) {

        const targetX = lerp(
            0.08,
            0.94,
            Math.random()
        );

        const ridgeY =
            getMountainRidge(targetX);

        const onRidge =
            Math.random() < 0.5;

        const targetY = onRidge

            ? ridgeY

            : lerp(
                ridgeY,
                0.65,
                Math.pow(Math.random(), 2)
            );

        mountainParticles.push({

            startX: Math.random(),

            startY: Math.random() * 0.75,

            targetX: targetX,

            targetY: targetY,

            radius: 0.5 + Math.random(),

            phase: Math.random() * Math.PI * 2,

            colour: i % 4 === 0
                ? "#F9CD85"
                : "#FFF0D9"

        });

    }

}

createMountainParticles();

function drawMountainGlow(opacity) {

    const w = canvas.width;
    const h = canvas.height;

    ctx.save();

    ctx.globalAlpha = opacity * 0.35;

    const glow = ctx.createRadialGradient(

        w * 0.68,
        h * 0.30,
        0,

        w * 0.68,
        h * 0.30,
        w * 0.28

    );

    glow.addColorStop(0, "#F9CD85");

    glow.addColorStop(0.4, "#A85C76");

    glow.addColorStop(
        1,
        "rgba(168, 92, 118, 0)"
    );

    ctx.fillStyle = glow;

    ctx.fillRect(0, 0, w, h * 0.75);

    ctx.restore();

}

function drawMountainMoment(time) {

    const mountains = constellations.find(
        c => c.id === "mountains"
    );

    if (!mountains.discovered) return;

    const elapsed = Math.max(
        0,
        time - mountains.discoveredAt
    );

    const gatherDuration = 4000;

    const holdDuration = 5000;

    const releaseDuration = 4000;

    const totalDuration =
        gatherDuration +
        holdDuration +
        releaseDuration;

    if (elapsed >= totalDuration) return;

    let progress;

    if (elapsed < gatherDuration) {

        progress = smoothstep(
            elapsed / gatherDuration
        );

    } else if (
        elapsed < gatherDuration + holdDuration
    ) {

        progress = 1;

    } else {

        progress = 1 - smoothstep(

            (elapsed -
            gatherDuration -
            holdDuration)
            / releaseDuration

        );

    }

    const opacity = Math.min(

        1,

        elapsed / 800,

        (totalDuration - elapsed) / 1000

    );

    const w = canvas.width;
    const h = canvas.height;

    drawMountainGlow(progress * opacity);

    ctx.save();

    // Mountain silhouette

    ctx.globalAlpha =
        progress * progress * 0.20;

    ctx.fillStyle = "#B88DA8";

    ctx.beginPath();

    mountainPeaks.forEach(function (peak, index) {

        const x = peak[0] * w;
        const y = peak[1] * h;

        if (index === 0) {

            ctx.moveTo(x, y);

        } else {

            ctx.lineTo(x, y);

        }

    });

    ctx.lineTo(w * 0.94, h * 0.65);

    ctx.lineTo(w * 0.08, h * 0.65);

    ctx.closePath();

    ctx.fill();

    // Illuminated ridges

    ctx.globalAlpha =
        progress * progress * 0.55;

    ctx.strokeStyle = "#E7B5CA";

    ctx.lineWidth = 0.9;

    ctx.beginPath();

    mountainPeaks.forEach(function (peak, index) {

        const x = peak[0] * w;
        const y = peak[1] * h;

        if (index === 0) {

            ctx.moveTo(x, y);

        } else {

            ctx.lineTo(x, y);

        }

    });

    ctx.stroke();

    // Gathering and dispersing stardust

    mountainParticles.forEach(function (particle) {

        const x = lerp(

            particle.startX * w,

            particle.targetX * w,

            progress

        );

        const y = lerp(

            particle.startY * h,

            particle.targetY * h,

            progress

        );

        const twinkle = Math.pow(

            Math.sin(
                time * 0.001 + particle.phase
            ),

            2

        );

        ctx.globalAlpha =
            opacity * (0.35 + twinkle * 0.5);

        ctx.fillStyle = particle.colour;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.restore();

}

/* =========================
   BEYOND INFINITY
========================= */

let infinityStartedAt = null;

let infinityMessageProgress = 0;

const infinityMessage =
    document.getElementById("infinityMessage");

function getInfinityCentreY() {

    return canvas.height * lerp(
        0.39,
        0.23,
        infinityMessageProgress
    );

}

let infinityReleaseAt = null;

const infinityReleaseDuration = 4500;

const infinityParticles = [];

const infinitySettings = {

    count: 650,

    speed: 0.24,

    spread: 8,

    formationDuration: 6000

};

function createInfinityParticles() {

    infinityParticles.length = 0;

    for (
        let i = 0;
        i < infinitySettings.count;
        i++
    ) {

        infinityParticles.push({

            startX: Math.random(),

            startY: Math.random() * 0.75,

            phase: Math.random() * Math.PI * 2,

            radius: 0.4 + Math.random() * 1.1,

            offset: Math.random() - 0.5,

            delay: Math.random() * 0.25,

            colour: i % 4 === 0
                ? "#FFAFC9"
                : "#FFF0D9"

        });

    }

}

function getInfinityPoint(angle) {

    const w = canvas.width;
    const h = canvas.height;

    const size = Math.min(
        w * 0.32,
        h * lerp(
            0.48,
            0.35,
            infinityMessageProgress
        )
    );

    return {

        x: w * 0.5 +
            size * Math.sin(angle),

        y: getInfinityCentreY() +
            size * 0.47 *
            Math.sin(angle * 2)

    };

}

function drawInfinityMoment(time) {

    if (infinityStartedAt === null) return;

    const elapsed = Math.max(
        0,
        time - infinityStartedAt
    );

    const duration =
        infinitySettings.formationDuration;
        infinityMessageProgress = smoothstep(

    Math.max(
        0,
        Math.min(
            1,
            (elapsed - duration) / 2500
        )
    )

);

infinityMessage.classList.toggle(

    "visible",

    elapsed >= duration + 1500 &&
    infinityReleaseAt === null

);

    const releaseProgress =
    infinityReleaseAt === null

        ? 0

        : smoothstep(
            Math.max(
                0,
                Math.min(
                    1,
                    (time - infinityReleaseAt)
                    / infinityReleaseDuration
                )
            )
        );

const progress = smoothstep(
    Math.min(1, elapsed / duration)
) * (1 - releaseProgress);

    const rotation =
        Math.max(0, elapsed - duration)
        / 1000 *
        infinitySettings.speed;

    const w = canvas.width;
    const h = canvas.height;

    ctx.save();

    // Soft celestial glow

    const size = Math.min(
        w * 0.32,
        h * 0.48
    );

    const glow = ctx.createRadialGradient(

        w * 0.5,
        getInfinityCentreY(),
        0,

        w * 0.5,
        getInfinityCentreY(),
        size * 1.5

    );

    glow.addColorStop(0, "#E7B5CA");

    glow.addColorStop(
        1,
        "rgba(231, 181, 202, 0)"
    );

    ctx.globalAlpha = progress * 0.12;

    ctx.fillStyle = glow;

    ctx.fillRect(0, 0, w, h * 0.75);

    // Gathering particles

    infinityParticles.forEach(function (particle) {

        const localProgress = smoothstep(

    Math.max(
        0,
        Math.min(
            1,
            (elapsed - particle.delay * duration)
            / (duration * (1 - particle.delay))
        )
    )

) * (1 - releaseProgress);

        const angle =
            particle.phase + rotation;

        const target = getInfinityPoint(angle);

        const offset =
            particle.offset *
            infinitySettings.spread;

        const targetX =
            target.x + offset * Math.sin(angle);

        const targetY =
            target.y + offset * Math.cos(angle);

        const x = lerp(

            particle.startX * w,

            targetX,

            localProgress

        );

        const y = lerp(

            particle.startY * h,

            targetY,

            localProgress

        );

        const twinkle = Math.pow(

            Math.sin(
                angle * 4 + time * 0.001
            ),

            2

        );

       ctx.globalAlpha =

    Math.min(1, elapsed / 1000) *

    (0.45 + twinkle * 0.45) *

    (1 - releaseProgress);

        ctx.fillStyle = particle.colour;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    ctx.restore();

    drawInfinityMemories(progress, rotation);

    if (releaseProgress >= 1) {
    infinityMessageProgress = 0;

infinityMessage.classList.remove("visible");
    infinityStartedAt = null;

    infinityReleaseAt = null;

    infinityParticles.length = 0;

    const infinity = constellations.find(
        c => c.id === "infinity"
    );

    infinity.discovered = false;

    infinity.discoveredAt = null;

    constellations.forEach(function (memory) {

        if (memory.id !== "infinity") {

            memory.discoveredAt =
                performance.now() - 60000;

        }

    });

}

}

function drawInfinityMemories(progress, rotation) {

    const memories = constellations.filter(

        c => c.id !== "infinity"

    );

    ctx.save();

    memories.forEach(function (memory, index) {

        const angle =

            index / memories.length *

            Math.PI * 2 +

            rotation;

        const target = getInfinityPoint(angle);

        const x = lerp(

            memory.x * canvas.width,

            target.x,

            progress

        );

        const y = lerp(

            memory.y * canvas.height,

            target.y,

            progress

        );

        ctx.globalAlpha = 0.95;

        ctx.fillStyle = "#FFAFC9";

        ctx.beginPath();

        ctx.arc(x, y, 2.6, 0, Math.PI * 2);

        ctx.fill();

    });

    ctx.restore();

}