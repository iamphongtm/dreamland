(() => {
  const root = document.querySelector(".XG3CzG_root");
  if (!root) return;

  const TOOLS = [
    {
      name: "Photoshop",
      skill: "Thành thạo · 95%",
      years: "Đã dùng: 5 năm",
      pct: 95,
      desc: "Ghép ảnh, chỉnh màu và dựng key visual cho chiến dịch.",
    },
    {
      name: "Illustrator",
      skill: "Thành thạo · 92%",
      years: "Đã dùng: 5 năm",
      pct: 92,
      desc: "Vẽ logo, nhân vật và hệ nhận diện vector sạch sẽ.",
    },
    {
      name: "Figma",
      skill: "Thành thạo · 88%",
      years: "Đã dùng: 3 năm",
      pct: 88,
      desc: "Làm layout, prototype và bàn giao file với team.",
    },
    {
      name: "Blender",
      skill: "Thành thạo · 85%",
      years: "Đã dùng: 3 năm",
      pct: 85,
      desc: "Dựng vật thể 3D phồng mềm, đáng yêu cho visual.",
    },
    {
      name: "After Effects",
      skill: "Thành thạo · 80%",
      years: "Đã dùng: 4 năm",
      pct: 80,
      desc: "Làm motion, sticker động và video ngắn mạng xã hội.",
    },
    {
      name: "Canva",
      skill: "Thành thạo · 90%",
      years: "Đã dùng: 4 năm",
      pct: 90,
      desc: "Tạo bộ mẫu dễ dùng để khách tự đăng mỗi ngày.",
    },
    {
      name: "Procreate",
      skill: "Thành thạo · 78%",
      years: "Đã dùng: 3 năm",
      pct: 78,
      desc: "Phác thảo tay, texture và minh họa trên iPad.",
    },
  ];

  // Boot animation: remove ready then re-add
  root.classList.remove("XG3CzG_ready");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.add("XG3CzG_ready"));
  });

  // Mouse parallax
  let mx = 0,
    my = 0,
    tx = 0,
    ty = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  function tick() {
    mx += (tx - mx) * 0.08;
    my += (ty - my) * 0.08;
    root.style.setProperty("--mx", mx.toFixed(4));
    root.style.setProperty("--my", my.toFixed(4));
    requestAnimationFrame(tick);
  }
  tick();

  // Scroll progress for data-p sections
  const pSections = [...document.querySelectorAll("[data-p]")];
  function updateProgress() {
    const vh = window.innerHeight;
    for (const el of pSections) {
      const r = el.getBoundingClientRect();
      const total = r.height + vh;
      const p = Math.min(1, Math.max(0, (vh - r.top) / total));
      el.style.setProperty("--p", p.toFixed(3));
    }
  }

  // Reveal on scroll
  const reveals = [...document.querySelectorAll("[data-reveal]")];
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  reveals.forEach((el) => io.observe(el));

  // Work articles also get is-in for mask reveal
  document.querySelectorAll(".XG3CzG_wk").forEach((el) => io.observe(el));

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Scroll cue
  document.querySelector(".XG3CzG_scrollCue")?.addEventListener("click", () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  });

  // Fun facts expand
  document.querySelectorAll(".XG3CzG_fact").forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.classList.contains("XG3CzG_factOn");
      document
        .querySelectorAll(".XG3CzG_fact")
        .forEach((b) => {
          b.classList.remove("XG3CzG_factOn");
          b.setAttribute("aria-expanded", "false");
        });
      if (!open) {
        btn.classList.add("XG3CzG_factOn");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // CRT / Linh OS
  const screen = document.querySelector(".XG3CzG_screenSlot .XG3CzG_screen");
  const icons = document.querySelectorAll(".XG3CzG_osIcons button");
  let powered = false;
  let activeWin = null;

  function powerOn() {
    if (!screen || powered) return;
    powered = true;
    screen.classList.add("XG3CzG_on");
  }

  function closeWin() {
    activeWin?.remove();
    activeWin = null;
    icons.forEach((b) => b.classList.remove("XG3CzG_osOn"));
  }

  function openTool(index) {
    powerOn();
    closeWin();
    const tool = TOOLS[index];
    if (!tool || !screen) return;
    icons[index]?.classList.add("XG3CzG_osOn");
    const iconSvg = icons[index]?.querySelector("svg")?.cloneNode(true);
    const win = document.createElement("div");
    win.className = "XG3CzG_osWin";
    win.innerHTML = `
      <div class="XG3CzG_osWinBar">
        <button type="button" aria-label="Đóng"></button>
        <i></i><i></i>
        <b>${tool.name}</b>
      </div>
      <div class="XG3CzG_osWinBody">
        <div data-icon></div>
        <div>
          <small>${tool.skill}</small>
          <span class="XG3CzG_meter"><i style="width:${tool.pct}%"></i></span>
          <small>${tool.years}</small>
          <p>${tool.desc}</p>
        </div>
      </div>`;
    const slot = win.querySelector("[data-icon]");
    if (iconSvg && slot) {
      iconSvg.classList.add("XG3CzG_osWinIcon");
      slot.replaceWith(iconSvg);
    }
    win.querySelector('[aria-label="Đóng"]')?.addEventListener("click", closeWin);
    screen.appendChild(win);
    activeWin = win;
  }

  icons.forEach((btn, i) => btn.addEventListener("click", () => openTool(i)));

  // IntersectionObserver to power CRT when visible
  if (screen) {
    const crtIO = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          powerOn();
          crtIO.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    crtIO.observe(screen);
  }

  // Media tilt
  document.querySelectorAll(".XG3CzG_media, .XG3CzG_folderWrap").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    });
  });

  // Envelope
  const env = document.querySelector(".XG3CzG_env");
  env?.addEventListener("click", () => {
    const open = env.classList.toggle("XG3CzG_envOpen");
    env.setAttribute("aria-expanded", open ? "true" : "false");
    const hint = document.querySelector(".XG3CzG_envHint");
    if (hint) hint.textContent = open ? "Bấm để đóng thư" : "Bấm để mở thư";
  });

  // Case study simple alert (demo)
  document.querySelectorAll(".XG3CzG_wBtn, .XG3CzG_media").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".XG3CzG_wk");
      const title = card?.querySelector("h3")?.textContent || "Dự án";
      // lightweight modal
      let modal = document.querySelector(".dl-modal");
      if (!modal) {
        modal = document.createElement("div");
        modal.className = "dl-modal";
        modal.innerHTML = `<div class="dl-modal__box"><button type="button" class="dl-modal__x" aria-label="Đóng">×</button><h3></h3><p></p></div>`;
        document.body.appendChild(modal);
        modal.addEventListener("click", (e) => {
          if (e.target === modal || e.target.classList.contains("dl-modal__x")) {
            modal.classList.remove("is-open");
          }
        });
      }
      modal.querySelector("h3").textContent = title;
      modal.querySelector("p").textContent =
        card?.querySelector("p")?.textContent || "";
      modal.classList.add("is-open");
    });
  });
})();
