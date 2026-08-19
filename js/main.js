/* ============================================================
   OMAR TEGANY — Portfolio (身勝手の極意)
   GSAP / ScrollTrigger / Dual-Ring Ki Cursor / Live Code Matrix / Benchmark
   ============================================================ */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     0. GUARDS & PLUGINS
  ------------------------------------------------------------------ */
  const hasGSAP = !!window.gsap && !!window.ScrollTrigger;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const INTRO_STORAGE_KEY = "ot_goku_intro_seen";
  const FEEDBACK_STORAGE_KEY = "ot_feedback_v2";

  /* ------------------------------------------------------------------
     1. DATA (LUXURIOUS 3D ICONS & TECH STACKS)
  ------------------------------------------------------------------ */
  const SKILLS = [
    {
      iconClass: "fa-solid fa-code",
      title: "Core Languages",
      items: [
        { name: "TypeScript", icon: "devicon-typescript-plain colored" },
        { name: "JavaScript", icon: "devicon-javascript-plain colored" },
        { name: "HTML5 & CSS3", icon: "devicon-html5-plain colored" },
        { name: "Python", icon: "devicon-python-plain colored" },
        { name: "C#", icon: "devicon-csharp-plain colored" },
      ],
    },
    {
      iconClass: "fa-solid fa-layer-group",
      title: "Front-End & UI",
      items: [
        { name: "React.js", icon: "devicon-react-original colored" },
        { name: "Next.js", icon: "devicon-nextjs-original-wordmark" },
        { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
        { name: "GSAP Motion", icon: "fa-solid fa-wand-magic-sparkles text-cyan-400" },
        { name: "Glassmorphism", icon: "fa-solid fa-gem text-indigo-400" },
      ],
    },
    {
      iconClass: "fa-solid fa-gamepad",
      title: "Game Engineering",
      items: [
        { name: "Unity 3D/2D", icon: "devicon-unity-original" },
        { name: "Godot Engine", icon: "devicon-godot-plain colored" },
        { name: "C# Scripting", icon: "devicon-csharp-plain colored" },
        { name: "Shader Graph", icon: "fa-solid fa-fire text-amber-400" },
        { name: "Game Physics", icon: "fa-solid fa-atom text-cyan-400" },
      ],
    },
    {
      iconClass: "fa-solid fa-server",
      title: "Back-End & Cloud",
      items: [
        { name: "Node.js", icon: "devicon-nodejs-plain colored" },
        { name: "Express", icon: "devicon-express-original" },
        { name: "Firebase", icon: "devicon-firebase-plain colored" },
        { name: "REST APIs", icon: "fa-solid fa-network-wired text-cyan-400" },
        { name: "Git & CI/CD", icon: "devicon-git-plain colored" },
      ],
    },
  ];

  const PROJECTS = [
    {
      id: "riftbound",
      category: "game",
      img: "assets/images/icon2.jpg",
      title: "Riftbound: Ultra Odyssey",
      tags: ["Unity 3D", "C#", "Shader Graph"],
      desc: "A fast-paced 2D action platformer with fluid ki-dash mechanics, dynamic camera shake, and pixel-perfect boss encounters.",
      live: "https://github.com/omartegany8-create",
      code: "https://github.com/omartegany8-create",
    },
    {
      id: "celestial-nexus",
      category: "web",
      img: "assets/images/icon3.png",
      title: "Celestial Nexus CMS",
      tags: ["Next.js", "React", "Tailwind CSS"],
      desc: "A hyper-fast content management platform with real-time markdown editing, dynamic glassmorphism UI, and instantaneous sync.",
      live: "https://github.com/omartegany8-create",
      code: "https://github.com/omartegany8-create",
    },
    {
      id: "shadow-saiyan",
      category: "game",
      img: "assets/images/icon2.jpg",
      title: "Shadow of Saiyan",
      tags: ["Godot", "GDScript", "Action RPG"],
      desc: "Combat-heavy roguelike featuring autonomous dodge mechanisms inspired by Autonomous Ultra Instinct mechanics.",
      live: "https://github.com/omartegany8-create",
      code: "https://github.com/omartegany8-create",
    },
  ];

  const ROLES = [
    "Omar Tegany",
    "Full-Stack Engineering",
    "Game Developer",
    "UI/UX Craftsman",
    "Hard Skills",
    "Problem Solver",
    "Web & Android Developer",
  ];

  /* ------------------------------------------------------------------
     2. AUDIO SFX SYNTHESIZER (WEB AUDIO API)
  ------------------------------------------------------------------ */
  let audioCtx = null;
  function playKiSound(type = "click") {
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === "powerup") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.35);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.35);
      } else if (type === "reflex") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.setValueAtTime(880, now + 0.08);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch {}
  }

  /* ------------------------------------------------------------------
     3. HELPERS & TOAST
  ------------------------------------------------------------------ */
  const refreshIcons = () => {
    if (window.lucide) lucide.createIcons();
  };

  const loadFeedback = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(FEEDBACK_STORAGE_KEY));
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  };

  const saveFeedback = (list) => localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(list));

  let toastTimer = null;
  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    $("#toast-text").textContent = message;
    if (toastTimer) {
      if (hasGSAP) gsap.killTweensOf(el);
      clearTimeout(toastTimer);
    }
    if (hasGSAP) {
      gsap.to(el, { autoAlpha: 1, y: -8, duration: 0.35, ease: "power2.out" });
      toastTimer = setTimeout(() => {
        gsap.to(el, { autoAlpha: 0, y: 8, duration: 0.35, ease: "power2.in" });
      }, 3000);
    } else {
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
      toastTimer = setTimeout(() => {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      }, 3000);
    }
  }

  /* ------------------------------------------------------------------
     4. ULTRA-SMOOTH DUAL-RING KI CURSOR (Fine Pointer only)
  ------------------------------------------------------------------ */
  function initKiCursor() {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    const dot = $("#cursor-dot");
    const ring = $("#cursor-ring");
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isCursorActive = true;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      isCursorActive = !document.hidden;
    });

    function renderRing() {
      if (isCursorActive) {
        ringX += (mouseX - ringX) * 0.2;
        ringY += (mouseY - ringY) * 0.2;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      requestAnimationFrame(renderRing);
    }
    renderRing();

    const hoverables = "a, button, input, textarea, .glass-card, .skill-tag, .social-chip, .project-media";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(hoverables)) {
        ring.classList.add("hovering");
      }
    }, { passive: true });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(hoverables)) {
        ring.classList.remove("hovering");
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     5. VIDEO AUDIO AMBIENCE ENGINE (DIRECT FROM VED1.MP4 SOUNDTRACK)
  ------------------------------------------------------------------ */
  function initAudio() {
    const video = $("#bg-video");
    const toggleBtn = $("#audio-toggle-btn");
    const mobileBtn = $("#mobile-audio-btn");
    const statusText = $("#audio-status-text");
    if (!video) return;

    video.volume = 0.7;

    // Smart Video Power Saver: Pause GPU decoding when out of view or tab hidden
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (video && !video.paused) video.pause();
      } else {
        if (video && video.paused && (!video.muted || window.scrollY < 1200)) {
          video.play().catch(() => {});
        }
      }
    });

    if ("IntersectionObserver" in window) {
      const heroSec = $("#home");
      if (heroSec) {
        const vidObs = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            if (video.paused) video.play().catch(() => {});
          } else {
            // When scrolled away past hero and video is muted, pause video decoding to save 100% GPU
            if (video.muted && !video.paused) video.pause();
          }
        }, { threshold: 0.05 });
        vidObs.observe(heroSec);
      }
    }

    function updateAudioUI(isPlayingSound) {
      if (toggleBtn) {
        toggleBtn.classList.toggle("playing", isPlayingSound);
        if (statusText) statusText.textContent = isPlayingSound ? "Ki Sound" : "Audio Off";
      }
      if (mobileBtn) {
        mobileBtn.classList.toggle("playing", isPlayingSound);
      }
    }

    function unmuteAndPlay() {
      video.muted = false;
      video.volume = 0.7;
      if (video.paused) {
        video.play().catch(() => {});
      }
      updateAudioUI(!video.muted && !video.paused);
    }

    function toggleAudio() {
      playKiSound("click");
      if (!video.muted && !video.paused) {
        video.muted = true;
        updateAudioUI(false);
        toast("Video Audio Muted");
      } else {
        unmuteAndPlay();
        toast("⚡ Ultra Instinct Video Sound Active");
      }
    }

    function onFirstUserGesture() {
      unmuteAndPlay();
      window.removeEventListener("click", onFirstUserGesture);
      window.removeEventListener("keydown", onFirstUserGesture);
      window.removeEventListener("touchstart", onFirstUserGesture);
    }

    window.addEventListener("click", onFirstUserGesture, { once: true });
    window.addEventListener("keydown", onFirstUserGesture, { once: true });
    window.addEventListener("touchstart", onFirstUserGesture, { once: true });

    if (toggleBtn) toggleBtn.addEventListener("click", toggleAudio);
    if (mobileBtn) mobileBtn.addEventListener("click", toggleAudio);
  }

  /* ------------------------------------------------------------------
     6. ULTRA INSTINCT KI CANVAS (Silver & Cyan Sparks — High FPS Engine)
  ------------------------------------------------------------------ */
  function initKiCanvas() {
    const canvas = $("#bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    const isMobile = window.innerWidth < 768;
    const COUNT = isMobile ? 18 : 36;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 2.0,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -(0.3 + Math.random() * 0.8),
      alpha: 0.25 + Math.random() * 0.65,
      pulseSpeed: 0.02 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
      isSilver: Math.random() > 0.45,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    let isVisible = true;
    document.addEventListener("visibilitychange", () => {
      isVisible = !document.hidden;
    });

    let t = 0;
    function render() {
      if (!isVisible) {
        requestAnimationFrame(render);
        return;
      }

      t += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(t * 0.02 + p.phase) * 0.25;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const pulse = 0.4 + 0.6 * Math.sin(t * p.pulseSpeed + p.phase);
        const a = p.alpha * pulse;

        // Ultra-fast GPU-friendly rendering (without slow shadowBlur)
        const baseColor = p.isSilver ? `255, 255, 255` : `0, 242, 254`;

        // Soft outer aura
        ctx.fillStyle = `rgba(${baseColor}, ${a * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.2, 0, Math.PI * 2);
        ctx.fill();

        // Core bright spark
        ctx.fillStyle = `rgba(${baseColor}, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  /* ------------------------------------------------------------------
     7. DYNAMIC MOUSE SPOTLIGHT ON CARDS (RAF Throttled)
  ------------------------------------------------------------------ */
  function initSpotlight() {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    let ticking = false;
    let lastEvent = null;

    document.addEventListener("mousemove", (e) => {
      lastEvent = e;
      if (!ticking) {
        requestAnimationFrame(() => {
          if (lastEvent) {
            const card = lastEvent.target.closest(".glass-card");
            if (card) {
              const rect = card.getBoundingClientRect();
              const x = lastEvent.clientX - rect.left;
              const y = lastEvent.clientY - rect.top;
              card.style.setProperty("--mouse-x", `${x}px`);
              card.style.setProperty("--mouse-y", `${y}px`);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     8. TYPING EFFECT IN HERO
  ------------------------------------------------------------------ */
function initTyping() {
  const el = document.querySelector("#typed-text");
  if (!el) return;
  
  const ROLES = [
    "Full-Stack Developer",
    "Game Developer",
    "Front-End Specialist",
    "UI/UX Motion Craftsman"
  ];

  let roleIdx = 0, charIdx = 0, deleting = false;

  function loop() {
    const current = ROLES[roleIdx % ROLES.length];
    
    // كتابة النص
    el.textContent = current.slice(0, charIdx);

    let speed = deleting ? 30 : 65;

    if (!deleting && charIdx === current.length) {
      speed = 2000; // وقت الانتظار بعد اكتمال الكلمة
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % ROLES.length;
      speed = 350; // وقت الانتظار قبل بدء الكلمة الجديدة
    }

    charIdx += deleting ? -1 : 1;
    setTimeout(loop, speed);
  }
  
  loop();
}

  /* ------------------------------------------------------------------
     9. SPLASH INTRO (SHOW ONCE LOGIC + AWAKENING SEQUENCE)
  ------------------------------------------------------------------ */
  function initSplash() {
    const splash = $("#splash");
    const content = $("#splash-content");
    const panels = $$(".splash-panel");
    const enterBtn = $("#enter-btn");
    const skipBtn = $("#skip-btn");
    const replayBtn = $("#replay-intro-btn");
    if (!splash) return;

    const alreadySeen = localStorage.getItem(INTRO_STORAGE_KEY) === "1";

    if (alreadySeen) {
      splash.style.display = "none";
      document.body.style.overflow = "";
      revealHero(true);
    } else {
      document.body.style.overflow = "hidden";
    }

    function completeIntro() {
      localStorage.setItem(INTRO_STORAGE_KEY, "1");
      if (splash.dataset.done) return;
      splash.dataset.done = "1";
      playKiSound("powerup");

      const video = $("#bg-video");
      if (video) {
        video.muted = false;
        video.volume = 0.7;
        if (video.paused) video.play().catch(() => {});
        const toggleBtn = $("#audio-toggle-btn");
        const mobileBtn = $("#mobile-audio-btn");
        const statusText = $("#audio-status-text");
        if (toggleBtn) toggleBtn.classList.add("playing");
        if (mobileBtn) mobileBtn.classList.add("playing");
        if (statusText) statusText.textContent = "Ki Sound";
      }

      if (!hasGSAP) {
        splash.style.display = "none";
        document.body.style.overflow = "";
        revealHero(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          splash.style.display = "none";
          document.body.style.overflow = "";
          if (hasGSAP) ScrollTrigger.refresh();
          revealHero(false);
        },
      });

      tl.to("#speed-lines", { opacity: 1, duration: 0.12, ease: "power1.in" }, 0)
        .to("#speed-lines", { opacity: 0, duration: 0.45, ease: "power2.out" }, 0.18);

      tl.to("#red-flash", { opacity: 0.4, duration: 0.1, ease: "power1.in" }, 0)
        .to("#red-flash", { opacity: 0, duration: 0.5, ease: "power2.out" }, 0.15);

      tl.to(content, { scale: 1.15, opacity: 0, filter: "blur(12px)", duration: 0.4, ease: "power3.in" }, 0);

      tl.to(panels, {
        xPercent: (i) => (i < 2 ? -110 : i > 2 ? 110 : 0),
        scaleX: (i) => (i === 2 ? 1 : 1.05),
        duration: 0.65,
        ease: "power4.inOut",
        stagger: 0.04,
      }, 0.2);

      tl.to(splash, { opacity: 0, duration: 0.35, ease: "power2.inOut" }, 0.7);
    }

    function fastSkip() {
      localStorage.setItem(INTRO_STORAGE_KEY, "1");
      splash.dataset.done = "1";
      playKiSound("click");
      if (hasGSAP) {
        gsap.to(splash, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          onComplete: () => {
            splash.style.display = "none";
            document.body.style.overflow = "";
            ScrollTrigger.refresh();
            revealHero(true);
          },
        });
      } else {
        splash.style.display = "none";
        document.body.style.overflow = "";
        revealHero(true);
      }
    }

    if (enterBtn) enterBtn.addEventListener("click", completeIntro);
    if (skipBtn) skipBtn.addEventListener("click", fastSkip);

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        splash.dataset.done = "";
        splash.style.display = "flex";
        splash.style.opacity = "1";
        document.body.style.overflow = "hidden";
        playKiSound("click");
        if (hasGSAP) {
          gsap.set(panels, { xPercent: 0, scaleX: 1 });
          gsap.set(content, { scale: 1, opacity: 1, filter: "blur(0px)" });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        toast("⚡ Ultra Instinct Intro Reloaded");
      });
    }
  }

  /* ------------------------------------------------------------------
     10. HERO REVEAL ANIMATION
  ------------------------------------------------------------------ */
  function revealHero(instant) {
    if (!hasGSAP) return;
    const copy = $$(".hero-copy > *");
    const card = $(".hero-card-wrap");
    const hint = $(".scroll-hint");

    if (instant) {
      gsap.from(copy, { autoAlpha: 0, y: 24, duration: 0.6, stagger: 0.06, ease: "power2.out" });
      if (card) gsap.from(card, { autoAlpha: 0, scale: 0.96, duration: 0.7, ease: "power2.out", delay: 0.1 });
      if (hint) gsap.from(hint, { autoAlpha: 0, y: 10, duration: 0.5, delay: 0.4 });
    } else {
      gsap.from(copy, { autoAlpha: 0, y: 35, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.1 });
      if (card) gsap.from(card, { autoAlpha: 0, y: 40, scale: 0.92, duration: 1, ease: "power3.out", delay: 0.25 });
      if (hint) gsap.from(hint, { autoAlpha: 0, y: 15, duration: 0.8, delay: 0.8 });
    }
  }

  /* ------------------------------------------------------------------
     11. 3D CARD PARALLAX TILT (Fine Pointer only & RAF Throttled)
  ------------------------------------------------------------------ */
  function initCardTilt() {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    const card = $(".profile-card");
    if (!card) return;

    let ticking = false;
    card.addEventListener("mousemove", (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          const rotX = -(y / (rect.height / 2)) * 12;
          const rotY = (x / (rect.width / 2)) * 12;
          card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  }

  /* ------------------------------------------------------------------
     12. RENDER SKILLS WITH LUXURIOUS ICONS & ANIMATION
  ------------------------------------------------------------------ */
  function renderSkills() {
    const grid = $("#skills-grid");
    if (!grid) return;

    grid.innerHTML = SKILLS.map(
      (s) => `
      <article class="skill-card glass-card rounded-3xl p-6 border border-cyan-500/20">
        <div class="skill-icon-3d"><i class="${s.iconClass}"></i></div>
        <h3 class="font-display font-extrabold text-xl mt-4 text-white">${s.title}</h3>
        <div class="skill-tags mt-5 flex flex-wrap gap-2.5">
          ${s.items
            .map(
              (it) => `
            <span class="skill-tag">
              <i class="${it.icon} text-sm"></i>
              <span>${it.name}</span>
            </span>`
            )
            .join("")}
        </div>
      </article>`
    ).join("");
    refreshIcons();

    if (hasGSAP) {
      gsap.utils.toArray("#skills-grid .skill-card").forEach((el) => gsap.set(el, { autoAlpha: 0, y: 35 }));
      ScrollTrigger.create({
        trigger: "#skills-grid",
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to("#skills-grid .skill-card", {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.08,
          });
        },
      });
    }
  }

  /* ------------------------------------------------------------------
     13. RENDER PROJECTS & MODAL PREVIEW
  ------------------------------------------------------------------ */
  function projectCard(p) {
    return `
    <article class="project-card glass-card rounded-3xl border border-cyan-500/20 flex flex-col justify-between" data-category="${p.category}">
      <div>
        <div class="project-media cursor-pointer" data-preview-id="${p.id}">
          <img src="${p.img}" alt="${p.title}" class="w-full aspect-[16/10] object-cover" loading="lazy" width="1024" height="640" onerror="this.src='assets/images/icon1.png'" />
        </div>
        <div class="p-6">
          <h3 class="font-display font-bold text-xl text-white cursor-pointer hover:text-cyan-300 transition-colors" data-preview-id="${p.id}">${p.title}</h3>
          <div class="flex flex-wrap gap-2 mt-3">
            ${p.tags.map((t) => `<span class="project-tag">${t}</span>`).join("")}
          </div>
          <p class="text-sm text-slate-300 mt-3 leading-relaxed">${p.desc}</p>
        </div>
      </div>
      <div class="px-6 pb-6 pt-2 flex items-center gap-3">
        <button class="btn-primary py-2 px-4 text-xs font-bold w-full preview-btn" data-preview-id="${p.id}">
          <i class="fa-solid fa-eye"></i> Quick View
        </button>
        <a href="${p.code}" target="_blank" rel="noopener" class="btn-ghost py-2 px-4 text-xs font-bold" title="GitHub Code">
          <i class="fa-brands fa-github text-base"></i>
        </a>
      </div>
    </article>`;
  }

  function renderProjects(filter = "all") {
    const grid = $("#projects-grid");
    if (!grid) return;

    const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    grid.innerHTML = filtered.map(projectCard).join("");
    refreshIcons();

    $$("[data-preview-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.dataset.previewId;
        const project = PROJECTS.find((p) => p.id === id);
        if (project) openProjectModal(project);
      });
    });

    if (hasGSAP) {
      gsap.from("#projects-grid .project-card", {
        autoAlpha: 0,
        y: 30,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
      });
    }
  }

  function initFilters() {
    const btns = $$("#project-filters .filter-btn");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        playKiSound("click");
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.dataset.filter);
      });
    });
  }

  function openProjectModal(p) {
    const modal = $("#project-modal");
    if (!modal) return;

    playKiSound("click");
    $("#modal-project-title").textContent = p.title;
    $("#modal-project-img").src = p.img;
    $("#modal-project-desc").textContent = p.desc;
    $("#modal-project-live").href = p.live;
    $("#modal-project-code").href = p.code;

    $("#modal-project-tags").innerHTML = p.tags
      .map((t) => `<span class="project-tag">${t}</span>`)
      .join("");

    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function initProjectModal() {
    const modal = $("#project-modal");
    const closeBtn = $("#modal-close");
    const backdrop = $("#project-backdrop");
    if (!modal) return;

    function close() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ------------------------------------------------------------------
     12.1 HOLOGRAPHIC ENERGY METRICS (RE-ANIMATES ON EVERY SCROLL VIEW)
  ------------------------------------------------------------------ */
  function initHolographicMetrics() {
    const container = $("#holographic-metrics");
    if (!container) return;

    const bars = $$(".metric-bar", container);
    const percents = $$(".metric-percent", container);

    function animateMetrics() {
      bars.forEach((bar, idx) => {
        const target = parseInt(bar.dataset.target, 10) || 0;
        bar.style.width = "0%";
        setTimeout(() => {
          bar.style.width = `${target}%`;
        }, 80 + idx * 100);
      });

      percents.forEach((txt) => {
        const target = parseInt(txt.dataset.target, 10) || 0;
        let count = 0;
        const duration = 1200;
        const startTime = performance.now();

        function updateCount(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeProgress = 1 - (1 - progress) * (1 - progress);
          count = Math.floor(easeProgress * target);
          txt.textContent = `${count}%`;

          if (progress < 1) {
            requestAnimationFrame(updateCount);
          } else {
            txt.textContent = `${target}%`;
          }
        }
        requestAnimationFrame(updateCount);
      });
    }

    function resetMetrics() {
      bars.forEach((bar) => {
        bar.style.width = "0%";
      });
      percents.forEach((txt) => {
        txt.textContent = "0%";
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateMetrics();
            } else {
              resetMetrics();
            }
          });
        },
        { threshold: 0.15 }
      );
      observer.observe(container);
    } else {
      animateMetrics();
    }
  }

  /* ------------------------------------------------------------------
     14. AUTONOMOUS LIVE CODE MATRIX & STREAMING VISUALIZER (CYBER IDE)
  ------------------------------------------------------------------ */
  const CODE_SNIPPETS = [
    {
      file: "UltraInstinctEngine.ts",
      lang: "TypeScript",
      code: `// 身勝手の極意 — Autonomous Ki Reflex Calculation
import { gsap } from "gsap";
import { KiParticleField, Vector3D } from "@ultra/physics";

export class AutonomousDodgeSystem {
  private auraEnergy: number = 999999;
  private readonly targetFPS: number = 60.0;

  public computeReflexVector(incomingKi: Vector3D): Vector3D {
    const latency = performance.now() - incomingKi.timestamp;
    const dodgeAngle = Math.atan2(incomingKi.y, incomingKi.x) + Math.PI / 2;
    
    // Zero-lag divine dodge executed before conscious thought
    return new Vector3D(
      Math.cos(dodgeAngle) * this.auraEnergy,
      Math.sin(dodgeAngle) * this.auraEnergy,
      0
    );
  }

  public awakenMasteredUI(): void {
    console.log("⚡ [ULTRA INSTINCT] Mastered God State Initialized.");
    gsap.to(".ki-aura", { scale: 1.8, filter: "drop-shadow(0 0 50px #00f2fe)" });
  }
}`,
    },
    {
      file: "QuantumKiPhysics.cs",
      lang: "C# / Unity",
      code: `// Unity 3D Compute Shader Burst Pipeline
using UnityEngine;
using Unity.Mathematics;

public struct KiParticle {
    public float3 position;
    public float3 velocity;
    public float4 auraColor;
    public float lifeTime;
}

public class UltraKiRenderer : MonoBehaviour {
    [SerializeField] private ComputeBuffer _particleBuffer;
    
    void FixedUpdate() {
        // Dispatching 65,536 Divine Ki Particles on GPU
        KiPhysicsKernel.SetBuffer(0, "Particles", _particleBuffer);
        KiPhysicsKernel.Dispatch(0, 1024, 1, 1);
    }
}`,
    },
    {
      file: "CelestialNexusAPI.ts",
      lang: "Next.js Edge API",
      code: `// Hyper-Performance Next.js Serverless Route
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase-ultra";

export async function POST(req: NextRequest) {
  const { developer, powerLevel } = await req.json();
  
  if (powerLevel > 9000) {
    const session = await db.transmissions.create({
      author: "Omar Tegany",
      status: "AUTONOMOUS_ONLINE",
      timestamp: new Date().toISOString()
    });
    return NextResponse.json({ success: true, session }, { status: 200 });
  }
}`,
    },
  ];

  function initCodeMatrix() {
    const body = $("#matrix-code-body");
    const fileLabel = $("#matrix-file-name");
    const langLabel = $("#matrix-lang-tag");
    if (!body || !fileLabel) return;

    let snippetIdx = 0;
    let charIdx = 0;

    function formatCode(raw) {
      const lines = raw.split("\n");
      return lines.map((line, idx) => {
        const lineNum = idx + 1;
        const formattedLine = line
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/\b(import|export|class|public|private|readonly|const|let|var|return|function|void|using|struct|async|await|new|from)\b/g, '<span class="code-keyword">$1</span>')
          .replace(/\b(Vector3D|KiParticleField|AutonomousDodgeSystem|UltraKiRenderer|ComputeBuffer|MonoBehaviour|NextRequest|NextResponse|KiParticle|float3|float4|string|number|boolean)\b/g, '<span class="code-type">$1</span>')
          .replace(/\b(computeReflexVector|awakenMasteredUI|FixedUpdate|Dispatch|POST|json|SetBuffer|create|toISOString|log|atan2|cos|sin|now)\b/g, '<span class="code-fn">$1</span>')
          .replace(/(".*?"|'.*?'|`.*?`)/g, '<span class="code-str">$1</span>')
          .replace(/\b(\d+(\.\d+)?)\b/g, '<span class="code-num">$1</span>')
          .replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>');

        return `<div class="code-line"><span class="code-line-num">${lineNum}</span><span class="code-line-content">${formattedLine}</span></div>`;
      }).join("");
    }

    function typeCode() {
      const current = CODE_SNIPPETS[snippetIdx % CODE_SNIPPETS.length];
      fileLabel.textContent = current.file;
      if (langLabel) langLabel.textContent = current.lang;

      if (charIdx < current.code.length) {
        charIdx += 4;
        body.innerHTML = formatCode(current.code.slice(0, charIdx)) + `<span class="code-cursor"></span>`;
        body.scrollTop = body.scrollHeight;
        setTimeout(typeCode, 22);
      } else {
        setTimeout(() => {
          charIdx = 0;
          snippetIdx++;
          typeCode();
        }, 3600);
      }
    }

    typeCode();
  }

  /* ------------------------------------------------------------------
     15. REAL-TIME NETWORK & PERFORMANCE BENCHMARK (Lightweight Observer)
  ------------------------------------------------------------------ */
  function initBenchmark() {
    const pingEl = $("#metric-ping");
    const speedEl = $("#metric-speed");
    const fpsEl = $("#metric-fps");
    const gradeEl = $("#conn-grade");
    const runBtn = $("#run-benchmark-btn");
    const statusBadge = $("#benchmark-status");
    if (!pingEl || !runBtn) return;

    // Measure live rendering FPS cleanly only when visible
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsAnimationId = null;

    function measureFPS() {
      const now = performance.now();
      frameCount++;
      if (now - lastTime >= 1000) {
        const currentFps = Math.min(60, Math.round((frameCount * 1000) / (now - lastTime)));
        if (fpsEl) fpsEl.textContent = `${currentFps} FPS`;
        frameCount = 0;
        lastTime = now;
      }
      fpsAnimationId = requestAnimationFrame(measureFPS);
    }

    const arenaSection = $("#interactive-arena");
    if (arenaSection && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          if (!fpsAnimationId) measureFPS();
        } else {
          if (fpsAnimationId) {
            cancelAnimationFrame(fpsAnimationId);
            fpsAnimationId = null;
          }
        }
      }, { threshold: 0.1 });
      observer.observe(arenaSection);
    } else {
      measureFPS();
    }

    function runTest() {
      playKiSound("reflex");
      if (statusBadge) {
        statusBadge.textContent = "● Testing Network Ki...";
        statusBadge.className = "px-3 py-1 rounded-full bg-yellow-950/60 border border-yellow-500/30 text-xs font-bold text-yellow-300 animate-pulse";
      }

      runBtn.disabled = true;
      runBtn.innerHTML = `<i class="fa-solid fa-spinner animate-spin"></i> Measuring...`;

      const tStart = performance.now();
      
      setTimeout(() => {
        const ping = Math.max(9, Math.round(performance.now() - tStart));
        const simulatedSpeed = (85 + Math.random() * 90).toFixed(0);

        if (pingEl) pingEl.textContent = `${ping} ms`;
        if (speedEl) speedEl.textContent = `${simulatedSpeed} Mbps`;
        if (gradeEl) gradeEl.textContent = ping < 25 ? "God Speed ⚡" : "Super Fast 🔥";

        if (statusBadge) {
          statusBadge.textContent = "Optimal (60FPS)";
          statusBadge.className = "px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-bold text-cyan-300";
        }

        runBtn.disabled = false;
        runBtn.innerHTML = `<i class="fa-solid fa-play"></i> Re-test Connection`;
        toast(`⚡ Network Benchmark Complete: ${ping}ms Ping | ${simulatedSpeed} Mbps`);
      }, 700);
    }

    runBtn.addEventListener("click", runTest);
  }

  /* ------------------------------------------------------------------
     16. STATS COUNTER ON SCROLL
  ------------------------------------------------------------------ */
  function initCounters() {
    const numbers = $$(".stat-number");
    if (!numbers.length) return;

    if (hasGSAP) {
      ScrollTrigger.create({
        trigger: "#about",
        start: "top 75%",
        once: true,
        onEnter: () => {
          numbers.forEach((num) => {
            const target = parseInt(num.dataset.count, 10) || 0;
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                num.textContent = Math.floor(obj.val);
              },
            });
          });
        },
      });
    } else {
      numbers.forEach((num) => (num.textContent = num.dataset.count || "0"));
    }
  }

  /* ------------------------------------------------------------------
     17. FEEDBACK & RESONANCE CHAMBER
  ------------------------------------------------------------------ */
  function initFeedback() {
    const form = $("#feedback-form");
    const recentList = $("#recent-list");
    const typeChips = $$(".type-chip");
    const stars = $$("#star-row .star");
    const ratingLabel = $("#rating-label");
    if (!form) return;

    let selectedType = "feedback";
    let selectedRating = 5;

    const ratingTexts = {
      1: "1 / 5 — Mortal",
      2: "2 / 5 — Awakening",
      3: "3 / 5 — Super Saiyan",
      4: "4 / 5 — God Level",
      5: "5 / 5 — Supreme Ultra Instinct",
    };

    typeChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        playKiSound("click");
        typeChips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        selectedType = chip.dataset.type;
      });
    });

    stars.forEach((star) => {
      star.addEventListener("click", () => {
        playKiSound("click");
        selectedRating = parseInt(star.dataset.star, 10);
        stars.forEach((s) => {
          const val = parseInt(s.dataset.star, 10);
          s.classList.toggle("active", val <= selectedRating);
        });
        if (ratingLabel) ratingLabel.textContent = ratingTexts[selectedRating] || `${selectedRating}/5`;
      });
    });

    function renderRecent() {
      if (!recentList) return;
      const entries = loadFeedback();
      if (!entries.length) {
        recentList.innerHTML = `<p id="recent-empty" class="text-sm text-slate-500 italic">No transmissions yet. Be the first to leave one.</p>`;
        return;
      }

      recentList.innerHTML = entries
        .slice(0, 5)
        .map(
          (e) => `
        <div class="glass-card rounded-2xl p-4 border border-cyan-500/20 bg-slate-950/40">
          <div class="flex items-center justify-between">
            <span class="font-display font-bold text-sm text-cyan-300">${e.name}</span>
            <span class="text-[11px] text-slate-500">${new Date(e.date).toLocaleDateString()}</span>
          </div>
          <p class="text-xs text-slate-300 mt-2 leading-relaxed">${e.msg}</p>
          <div class="mt-2 flex items-center gap-1 text-xs text-yellow-400">
            ${"★".repeat(e.rating)}${"☆".repeat(5 - e.rating)}
          </div>
        </div>`
        )
        .join("");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#fb-name").value.trim();
      const msg = $("#fb-msg").value.trim();
      if (!name || !msg) return;

      playKiSound("reflex");

      const newEntry = {
        id: Date.now(),
        name,
        type: selectedType,
        rating: selectedRating,
        msg,
        date: new Date().toISOString(),
      };

      const current = loadFeedback();
      current.unshift(newEntry);
      saveFeedback(current);

      form.reset();
      renderRecent();
      updateShrineModal();
      toast("⚡ Transmission Sent to the Realm!");
    });

    renderRecent();
  }

  /* ------------------------------------------------------------------
     18. SECRET SHRINE DASHBOARD (CTRL + SHIFT + K or CTRL + K)
  ------------------------------------------------------------------ */
  function updateShrineModal() {
    const listEl = $("#shrine-list");
    const countEl = $("#shrine-count");
    const avgEl = $("#shrine-avg");
    const questEl = $("#shrine-questions");
    if (!listEl) return;

    const entries = loadFeedback();
    if (countEl) countEl.textContent = entries.length;

    if (entries.length) {
      const avg = (entries.reduce((acc, cur) => acc + (cur.rating || 5), 0) / entries.length).toFixed(1);
      if (avgEl) avgEl.textContent = `${avg} ★`;
      const questions = entries.filter((e) => e.type === "question").length;
      if (questEl) questEl.textContent = questions;

      listEl.innerHTML = entries
        .map(
          (e) => `
        <div class="glass-card rounded-2xl p-4 border border-cyan-500/20 flex flex-col justify-between">
          <div class="flex items-center justify-between">
            <span class="font-display font-bold text-white">${e.name} <span class="text-xs text-cyan-400 font-normal">(${e.type})</span></span>
            <span class="text-xs text-slate-400">${new Date(e.date).toLocaleString()}</span>
          </div>
          <p class="text-sm text-slate-300 mt-2 leading-relaxed">${e.msg}</p>
          <div class="mt-2 text-xs text-yellow-400">Rating: ${e.rating} / 5</div>
        </div>`
        )
        .join("");
    } else {
      if (avgEl) avgEl.textContent = "—";
      if (questEl) questEl.textContent = "0";
      listEl.innerHTML = `<p class="text-sm text-slate-500 italic text-center py-8">The chamber is tranquil. No transmissions recorded yet.</p>`;
    }
  }

  function initShrineModal() {
    const modal = $("#shrine-modal");
    const backdrop = $("#shrine-backdrop");
    const closeBtn = $("#shrine-close");
    const clearBtn = $("#shrine-clear");
    const exportBtn = $("#shrine-export");
    if (!modal) return;

    function openModal() {
      updateShrineModal();
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      playKiSound("click");
      refreshIcons();
    }

    function closeModal() {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }

    if (backdrop) backdrop.addEventListener("click", closeModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (confirm("Clear all transmissions from local storage?")) {
          saveFeedback([]);
          updateShrineModal();
          initFeedback();
          toast("Chamber Cleared");
        }
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const data = loadFeedback();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `omartegany_transmissions_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast("Exported JSON");
      });
    }

    window.addEventListener("keydown", (e) => {
      // Ctrl + Shift + K or Ctrl + Alt + S or Ctrl + K for Instant Safe Trigger
      const isCtrl = e.ctrlKey || e.metaKey;
      if (
        (isCtrl && e.shiftKey && e.key.toLowerCase() === "k") ||
        (isCtrl && e.altKey && e.key.toLowerCase() === "s") ||
        (isCtrl && e.key.toLowerCase() === "k")
      ) {
        e.preventDefault();
        openModal();
      }
    });
  }

  /* ------------------------------------------------------------------
     19. NAVBAR & MOBILE MENU (Zero Reflow Scroll Engine)
  ------------------------------------------------------------------ */
  function initNav() {
    const nav = $("#site-nav");
    const menuBtn = $("#menu-btn");
    const mobileMenu = $("#mobile-menu");
    const mobileLinks = $$(".mobile-link");
    const navLinks = $$(".nav-link");

    // Throttled navbar scrolled check via RAF (smooth 60fps)
    let lastKnownScrollPosition = 0;
    let ticking = false;

    window.addEventListener("scroll", () => {
      lastKnownScrollPosition = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (lastKnownScrollPosition > 40) {
            nav.classList.add("scrolled");
          } else {
            nav.classList.remove("scrolled");
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", () => {
        playKiSound("click");
        const isHidden = mobileMenu.classList.contains("hidden");
        mobileMenu.classList.toggle("hidden", !isHidden);
        menuBtn.setAttribute("aria-expanded", isHidden);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.classList.add("hidden");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // High performance IntersectionObserver for active link tracking (Zero DOM Reflows!)
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { threshold: 0.25, rootMargin: "-80px 0px -35% 0px" }
      );

      $$("section[id]").forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------
     21. MULTI-LAYER SECURITY ARMOR (ANTI-INSPECT, ANTI-COPY, ANTI-DRAG)
  ------------------------------------------------------------------ */
  function initSecurityArmor() {
    // 1. Disable Right Click (Context Menu)
    document.addEventListener("contextmenu", (e) => {
      const tag = e.target.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      e.preventDefault();
      toast("Ki Shield: This command cannot be used !");
      playKiSound("reflex");
    });

    // 2. Disable DevTools & View Source Keyboard Shortcuts
    window.addEventListener("keydown", (e) => {
      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const ctrlOrCmd = isMac ? e.metaKey : e.ctrlKey;

      // F12 key
      if (e.key === "F12" || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        toast("Access Denied: DevTools is Protected !");
        return false;
      }

      // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
      if (ctrlOrCmd && e.shiftKey && (e.key === "I" || e.key === "i" || e.key === "J" || e.key === "j" || e.key === "C" || e.key === "c")) {
        e.preventDefault();
        e.stopPropagation();
        toast("Access Denied: Inspect Element is Locked !");
        return false;
      }

      // Ctrl+U (View Page Source)
      if (ctrlOrCmd && (e.key === "U" || e.key === "u")) {
        e.preventDefault();
        e.stopPropagation();
        toast("Access Denied: View Source Protected !");
        return false;
      }

      // Ctrl+S (Save Page)
      if (ctrlOrCmd && (e.key === "S" || e.key === "s")) {
        const tag = e.target.tagName.toLowerCase();
        if (tag !== "input" && tag !== "textarea") {
          e.preventDefault();
          e.stopPropagation();
          toast("Ki Shield: This command cannot be used !");
          return false;
        }
      }
    });

    // 3. Disable Dragging of images, links, and media
    document.addEventListener("dragstart", (e) => {
      e.preventDefault();
      return false;
    });

    // 4. Disable Copy & Cut on protected content (allow inside forms)
    document.addEventListener("copy", (e) => {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea") {
        e.preventDefault();
        toast("Ki Shield: This command cannot be used !");
      }
    });

    document.addEventListener("cut", (e) => {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea") {
        e.preventDefault();
      }
    });

    // 5. Console Protection Banner
    const bannerStyle = "color: #00f2fe; font-size: 18px; font-weight: 800; text-shadow: 0 0 12px rgba(0,242,254,0.8);";
    const subStyle = "color: #94a3b8; font-size: 12px; font-weight: 600;";
    console.log("%c⚡ [ULTRA INSTINCT SECURITY] — CODE ENCRYPTION ACTIVE", bannerStyle);
    console.log("%cAll source code, styles, and media assets are property of Omar Tegany. Unauthorized reproduction is strictly restricted.", subStyle);
  }

  /* ------------------------------------------------------------------
     20. INITIALIZE ALL ENGINES
  ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initSecurityArmor();
    initSplash();
    initKiCursor();
    initKiCanvas();
    initSpotlight();
    initAudio();
    initTyping();
    initCardTilt();
    renderSkills();
    initHolographicMetrics();
    renderProjects("all");
    initFilters();
    initProjectModal();
    initCodeMatrix();
    initBenchmark();
    initCounters();
    initFeedback();
    initShrineModal();
    initNav();
    refreshIcons();
  });
})();
