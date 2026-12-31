(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let rafId = null;

    const FLAKE_COUNT = window.innerWidth < 640 ? 32 : 55; // умеренно, без метели

    let prevWidth = 0;
    let resizeRaf = null;

    function getTargetFlakeCount(w) {
        if (w < 640) return 32;
        return Math.min(110, Math.max(55, Math.round(w / 24)));
    }

    function resize() {
        const nextWidth = document.documentElement.clientWidth || window.innerWidth;
        const nextHeight = window.innerHeight;
        const prevW = prevWidth;
        const prevH = height;

        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = nextWidth;
        height = nextHeight;

        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        prevWidth = width;

        if (!flakes.length) return;

        // Равномерно переносим существующие снежинки на новое поле
        if (prevW > 0 && prevH > 0) {
            const scaleX = width / prevW;
            const scaleY = height / prevH;
            for (let i = 0; i < flakes.length; i++) {
                flakes[i].x = Math.min(width, Math.max(0, flakes[i].x * scaleX));
                flakes[i].y = Math.min(height, Math.max(0, flakes[i].y * scaleY));
            }
        }

        const targetCount = getTargetFlakeCount(width);

        if (flakes.length < targetCount) {
            const addCount = targetCount - flakes.length;
            for (let i = 0; i < addCount; i++) {
                flakes.push(createFlake(true));
            }
        } else if (flakes.length > targetCount) {
            flakes.length = targetCount;
        }
    }

    function scheduleResize() {
        if (resizeRaf) return;
        resizeRaf = requestAnimationFrame(() => {
            resizeRaf = null;
            resize();
        });
    }

    function createFlake(randomY = false) {
        return {
            x: Math.random() * width,
            y: randomY ? Math.random() * height : -10,
            r: 0.8 + Math.random() * 2.0,          // размер снежинки
            vy: 0.35 + Math.random() * 0.65,       // скорость падения
            vx: (Math.random() - 0.5) * 0.3,       // лёгкий снос вбок
            drift: Math.random() * Math.PI * 2,    // фаза покачивания
            driftSpeed: 0.008 + Math.random() * 0.012,
            alpha: 0.25 + Math.random() * 0.5      // полупрозрачность
        };
    }

    function init() {
        prevWidth = document.documentElement.clientWidth || window.innerWidth;
        resize();
        flakes = Array.from({ length: FLAKE_COUNT }, () => createFlake(true));
    }

    function tick() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            f.drift += f.driftSpeed;
            f.x += f.vx + Math.sin(f.drift) * 0.25;
            f.y += f.vy;

            // плавный перезапуск сверху/сбоку
            if (f.y > height + 10) {
                flakes[i] = createFlake(false);
                continue;
            }
            if (f.x > width + 10) f.x = -10;
            if (f.x < -10) f.x = width + 10;

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(241, 245, 249, ${f.alpha})`;
            ctx.fill();
        }

        rafId = requestAnimationFrame(tick);
    }

    // пауза, если вкладка свёрнута
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        } else if (!rafId) {
            rafId = requestAnimationFrame(tick);
        }
    });

    window.addEventListener('resize', scheduleResize, { passive: true });
    window.visualViewport?.addEventListener('resize', scheduleResize, { passive: true });

    init();
    rafId = requestAnimationFrame(tick);
})();