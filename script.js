(function () {
      const PHOTOS = [
        {
          src: "assets/images/pattu1.jpg",
          badge: "Shy Saree Queen 👑",
          line: "Shy Saree Queen 👑 — One soft glance and my whole heart melts."
        },
        {
          src: "assets/images/pattu2.jpg",
          badge: "Traditional Princess 🌸",
          line: "Traditional Princess 🌸 — Jasmine in her hair, pure magic in her smile."
        },
        {
          src: "assets/images/pattu3.jpg",
          badge: "Attitude Girl 😎",
          line: "Attitude Girl 😎 — Too cute to handle, too cool to ignore."
        },
        {
          src: "assets/images/pattu4.jpg",
          badge: "Dreamy Romantic Girl 💕",
          line: "Dreamy Romantic Girl 💕 — Straight out of my favourite love story."
        }
      ];

      const COUPLE = "assets/images/couple.jpg";

      const STEP_BG = [
        PHOTOS[0].src,
        PHOTOS[1].src,
        PHOTOS[2].src,
        PHOTOS[3].src,
        PHOTOS[0].src,
        COUPLE,
        COUPLE,
        COUPLE
      ];

      const NOTES = [
        "Ever since the day I met you, every ordinary day has felt a little more beautiful. Having you in my life makes me feel like the luckiest person in the world. 💕",
        "Your smile, your care, even your little moments of anger… I adore every bit of it. Simply being yourself is what makes me fall for you all over again. 🥰",
        "We’ll meet in person soon. Until then, keep this little gift close to your heart — I’m waiting for the day I get to hold your hand and walk beside you. 🤗"
      ];

      const FINAL_QUOTE = "No matter how far apart we are, my whole heart is always right there with you. Happy 20th Birthday, Pattu. Love you always, forever. ❤️";

      const $ = (id) => document.getElementById(id);

            /* Default Background Song: Mazhai Kuruvi (Local MP3) */
      const BGM = (function () {
        const audio = $("bgSong");
        const btn = $("bgmBtn");
        let playing = false;

        function updateBtn() {
          if (!btn) return;
          btn.classList.toggle("playing", playing);
          btn.setAttribute("aria-pressed", String(playing));
          btn.textContent = playing ? "♪ Mazhai Kuruvi On" : "♪ Mazhai Kuruvi";
        }

        function start() {
          if (!audio || playing) return;
          audio.volume = 0.85;
          const p = audio.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              playing = true;
              updateBtn();
            }).catch(() => {});
          } else {
            playing = true;
            updateBtn();
          }
        }

        function stop() {
          playing = false;
          if (audio) audio.pause();
          updateBtn();
        }

        function toggle() {
          if (playing) stop();
          else start();
        }

        if (btn) btn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggle();
        });

        function unlockOnFirstTap(e) {
          if (e.target === btn) return;
          start();
          document.removeEventListener("pointerdown", unlockOnFirstTap);
        }
        document.addEventListener("pointerdown", unlockOnFirstTap, { passive: true });

        updateBtn();
        return { start, stop, toggle };
      })();


      /* Starlight & Sky Lantern Canvas */
      const Sky = (function () {
        const canvas = $("skyCanvas");
        const ctx = canvas.getContext("2d");
        let w = 0, h = 0, stars = [], lanterns = [], rafId = null;

        function resize() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          w = window.innerWidth;
          h = window.innerHeight;
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          stars = Array.from({ length: 65 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.3 + 0.35,
            a: Math.random() * 0.6 + 0.15,
            p: Math.random() * Math.PI * 2,
            s: Math.random() * 0.015 + 0.006,
            c: Math.random() > 0.65 ? "#f2a7c3" : "#e3c38a"
          }));
        }

        function releaseLanterns(count = 16) {
          for (let i = 0; i < count; i++) {
            lanterns.push({
              x: Math.random() * w,
              y: h + 20 + Math.random() * 240,
              vy: 0.45 + Math.random() * 0.65,
              vx: (Math.random() - 0.5) * 0.3,
              size: 10 + Math.random() * 12,
              sway: Math.random() * Math.PI * 2
            });
          }
        }

        function draw() {
          ctx.clearRect(0, 0, w, h);
          for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            s.p += s.s;
            ctx.globalAlpha = s.a * (0.5 + 0.5 * Math.sin(s.p));
            ctx.fillStyle = s.c;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
          for (let i = lanterns.length - 1; i >= 0; i--) {
            const l = lanterns[i];
            l.y -= l.vy;
            l.sway += 0.015;
            l.x += l.vx + Math.sin(l.sway) * 0.25;
            const grad = ctx.createRadialGradient(l.x, l.y, 2, l.x, l.y, l.size * 2.2);
            grad.addColorStop(0, "rgba(255, 224, 150, 0.85)");
            grad.addColorStop(0.5, "rgba(242, 167, 195, 0.32)");
            grad.addColorStop(1, "rgba(242, 167, 195, 0)");
            ctx.globalAlpha = 0.88;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(l.x, l.y, l.size * 2.2, 0, Math.PI * 2);
            ctx.fill();
            if (l.y < -60) lanterns.splice(i, 1);
          }
          ctx.globalAlpha = 1;
          rafId = requestAnimationFrame(draw);
        }

        function init() {
          if (rafId) cancelAnimationFrame(rafId);
          resize();
          draw();
        }

        window.addEventListener("resize", resize);
        return { init, releaseLanterns };
      })();

      /* Background Photo Layer */
      const bgLayer = $("bgPhotoLayer");
      const bgSlides = STEP_BG.map((src, idx) => {
        const div = document.createElement("div");
        div.className = "bg-photo-slide" + (idx === 0 ? " active" : "");
        div.style.backgroundImage = `url("${src}")`;
        bgLayer.appendChild(div);
        return div;
      });

      /* Continuous HOLD US Heart Flow */
      const heartLayer = $("heartFlowLayer");
      const heartSymbols = ["♡", "♥", "💗", "💖", "💕", "✨", "🦋"];
      let heartTimer = null;

      function spawnFlowHeart() {
        const el = document.createElement("span");
        const sym = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        el.className = "float-heart";
        el.textContent = sym;
        el.style.left = (Math.random() * 96) + "vw";
        el.style.fontSize = (14 + Math.random() * 18) + "px";
        el.style.color = sym === "♡" || sym === "♥" ? "#f2a7c3" : "";
        el.style.setProperty("--dx", (Math.random() * 110 - 55) + "px");
        const dur = 7 + Math.random() * 6;
        el.style.animationDuration = dur + "s";
        heartLayer.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 200);
      }

      function burst(count = 20) {
        const icons = ["💗", "✨", "💕", "♡", "🌸", "💖", "🧸"];
        for (let i = 0; i < count; i++) {
          const s = document.createElement("span");
          s.className = "pop-spark";
          s.textContent = icons[i % icons.length];
          s.style.left = (4 + Math.random() * 92) + "vw";
          s.style.bottom = "-24px";
          s.style.color = "#f2a7c3";
          s.style.animationDelay = (Math.random() * 0.5) + "s";
          document.body.appendChild(s);
          setTimeout(() => s.remove(), 2900);
        }
      }

      /* Step Navigation */
      let cur = 0;
      const totalSteps = 8;

      function go(n) {
        $("s" + cur).classList.remove("on");
        bgSlides[cur].classList.remove("active");
        cur = n;
        $("s" + cur).classList.add("on");
        bgSlides[cur].classList.add("active");
        $("stepBadge").textContent = `${cur + 1} / ${totalSteps}`;
        $("backBtn").style.display = cur > 0 ? "inline-flex" : "none";
        if (cur === 7) HugGame.resize();
        if (cur > 0) burst(12);
      }

      $("backBtn").addEventListener("click", () => {
        if (cur > 0) go(cur - 1);
      });

      /* Step 1: 3 Candles on Cake */
      const candles = [...document.querySelectorAll(".candle-btn")];
      function updateCakeGlow() {
        const left = candles.filter((c) => c.classList.contains("lit")).length;
        $("cakeGlow").style.opacity = String(0.18 + left * 0.27);
      }

      candles.forEach((candle, idx) => {
        candle.addEventListener("click", () => {
          if (!candle.classList.contains("lit")) return;
          candle.classList.remove("lit");
          candle.classList.add("just-out");
          setTimeout(() => candle.classList.remove("just-out"), 1250);

          const remaining = candles.filter((c) => c.classList.contains("lit")).length;
          updateCakeGlow();

          if (remaining > 0) {
            $("wishText").textContent = `Beautiful! ${remaining} candle${remaining === 1 ? "" : "s"} left… ✨`;
          } else {
            $("wishText").textContent = "May your wish come true, Pattu ✨ Happy 20th Birthday! 🥳";
            $("n0").style.display = "inline-block";
            burst(30);
            Sky.releaseLanterns(12);
          }
        });
      });

      $("n0").addEventListener("click", () => {
        go(1);
      });

      /* 4-Dodge NO Button -> Vanishes completely after 4 tries (Works smoothly on phone touch & desktop) */
      function setupFourDodgeVanish(noBtn, yesBtn, teaseEl, messages) {
        let tries = 0;
        let lastEventTime = 0;

        function dodge(e) {
          const now = Date.now();
          if (now - lastEventTime < 300) return;
          lastEventTime = now;
          if (e) e.preventDefault();

          tries++;

          const scale = Math.min(1.18, 1 + tries * 0.045);
          yesBtn.style.transform = `scale(${scale})`;

          if (tries >= 4) {
            teaseEl.textContent = messages[3];
            noBtn.classList.add("vanish");
            setTimeout(() => {
              noBtn.style.display = "none";
            }, 280);
            return;
          }

          teaseEl.textContent = messages[tries - 1];
          const pad = 20;
          const bw = noBtn.offsetWidth || 110;
          const bh = noBtn.offsetHeight || 46;
          const maxX = Math.max(pad, window.innerWidth - bw - pad);
          const maxY = Math.max(84, window.innerHeight - bh - 46);
          noBtn.style.position = "fixed";
          noBtn.style.zIndex = "35";
          noBtn.style.left = (pad + Math.random() * (maxX - pad)) + "px";
          noBtn.style.top = (84 + Math.random() * (maxY - 84)) + "px";
        }

        // Desktop hover dodges; mobile touch/click dodges reliably without double-firing
        noBtn.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "mouse") dodge(e);
        });
        noBtn.addEventListener("click", dodge);

        return () => {
          tries = 0;
          lastEventTime = 0;
          noBtn.classList.remove("vanish");
          noBtn.style.display = "inline-flex";
          noBtn.style.position = "static";
          yesBtn.style.transform = "";
          teaseEl.textContent = "";
        };
      }

      $("yes1").addEventListener("click", () => {
        go(2);
      });

      const resetNo1 = setupFourDodgeVanish(
        $("no1"),
        $("yes1"),
        $("tease1"),
        [
          "Wait… are you sure, Pattu? 🥺",
          "The teddy is begging you nicely! 🧸",
          "One more try and this NO button disappears! 🙈",
          "Poof! NO button is gone — only YES is left! ❤️"
        ]
      );

      /* Step 3: Three Teddies */
      const openedTeddies = new Set();
      const teddiesWrap = $("teddies");

      NOTES.forEach((text, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "teddy-btn";
        btn.setAttribute("aria-label", `Open teddy gift ${idx + 1}`);
        btn.innerHTML = `
          <span class="teddy-emoji">🧸</span>
          <span class="teddy-gift">🎁</span>
          <span class="teddy-status">Note ${idx + 1}</span>
        `;
        btn.addEventListener("click", () => {
          openedTeddies.add(idx);
          btn.classList.add("open");
          btn.querySelector(".teddy-status").textContent = "Opened ♡";
          const noteBox = $("noteBox");
          noteBox.style.display = "block";
          noteBox.textContent = text;
          burst(10);
          if (openedTeddies.size >= NOTES.length) {
            $("n2").style.display = "inline-block";
          }
        });
        teddiesWrap.appendChild(btn);
      });

      $("n2").addEventListener("click", () => {
        go(3);
      });

      /* Step 4: Full-Page Split Photo Gallery (Blur -> Clear on Touch + Fun Lines) */
      const splitGallery = $("splitGallery");
      let highlightedIndex = -1;
      const splitPanels = [];

      PHOTOS.forEach((photo, idx) => {
        const panel = document.createElement("button");
        panel.type = "button";
        panel.className = "split-panel";
        panel.setAttribute("aria-label", `Highlight ${photo.badge}`);

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.badge;

        const tag = document.createElement("span");
        tag.className = "photo-vibe-tag";
        tag.textContent = photo.badge;

        panel.appendChild(img);
        panel.appendChild(tag);

        panel.dataset.idx = String(idx);

        function activatePanel(allowToggleOff) {
          if (highlightedIndex === idx && allowToggleOff) {
            highlightedIndex = -1;
            splitGallery.classList.remove("has-highlight");
            panel.classList.remove("highlighted");
            $("photoFunLine").textContent = "Touch any photo to clear the blur & see her vibe ✨";
          } else if (highlightedIndex !== idx) {
            highlightedIndex = idx;
            splitGallery.classList.add("has-highlight");
            splitPanels.forEach((p, i) => p.classList.toggle("highlighted", i === idx));
            $("photoFunLine").textContent = photo.line;
          }
        }

        // Instant highlight the moment a finger touches the screen on mobile or mouse clicks
        // Mouse hover/track highlights photo immediately on desktop
        panel.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "mouse") activatePanel(false);
        });

        // Phone touch highlights immediately (and tapping same photo again resets)
        panel.addEventListener("pointerdown", (e) => {
          if (e.pointerType !== "mouse") {
            e.preventDefault();
            activatePanel(true);
          }
        });

        panel.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activatePanel(true);
          }
        });

        splitPanels.push(panel);
        splitGallery.appendChild(panel);
      });

      // Track mouse movement OR finger slide across photos live
      splitGallery.addEventListener("pointermove", (e) => {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const panel = el && el.closest ? el.closest(".split-panel") : null;
        if (!panel) return;
        const idx = Number(panel.dataset.idx);
        if (!Number.isNaN(idx) && idx !== highlightedIndex) {
          highlightedIndex = idx;
          splitGallery.classList.add("has-highlight");
          splitPanels.forEach((p, i) => p.classList.toggle("highlighted", i === idx));
          $("photoFunLine").textContent = PHOTOS[idx].line;
        }
      });

      /* Draggable & Collapsible Overlay Box for Step 4 */
      (function initMovableOverlay() {
        const box = $("splitOverlay");
        const handle = $("overlayDragHandle");
        const toggleBtn = $("toggleOverlayBtn");
        let isDragging = false;
        let startX = 0, startY = 0;
        let boxLeft = 0, boxTop = 0;

        toggleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const collapsed = box.classList.toggle("collapsed");
          toggleBtn.textContent = collapsed ? "Show ▴" : "Hide ▾";
        });

        handle.addEventListener("pointerdown", (e) => {
          if (e.target === toggleBtn) return;
          isDragging = true;
          box.classList.add("dragging");
          const rect = box.getBoundingClientRect();
          box.style.transform = "none";
          box.style.bottom = "auto";
          box.style.left = rect.left + "px";
          box.style.top = rect.top + "px";
          boxLeft = rect.left;
          boxTop = rect.top;
          startX = e.clientX;
          startY = e.clientY;
          handle.setPointerCapture(e.pointerId);
        });

        handle.addEventListener("pointermove", (e) => {
          if (!isDragging) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          const maxLeft = Math.max(8, window.innerWidth - box.offsetWidth - 8);
          const maxTop = Math.max(64, window.innerHeight - box.offsetHeight - 10);
          const nextLeft = Math.min(maxLeft, Math.max(8, boxLeft + dx));
          const nextTop = Math.min(maxTop, Math.max(64, boxTop + dy));
          box.style.left = nextLeft + "px";
          box.style.top = nextTop + "px";
        });

        function stopDrag() {
          if (!isDragging) return;
          isDragging = false;
          box.classList.remove("dragging");
        }

        handle.addEventListener("pointerup", stopDrag);
        handle.addEventListener("pointercancel", stopDrag);
      })();

      $("n3").addEventListener("click", () => {
        go(4);
      });

      /* Step 5: Will you be mine? (4 dodges then NO vanishes) */
      $("yes4").addEventListener("click", () => {
        burst(34);
        go(5);
      });

      const resetNo4 = setupFourDodgeVanish(
        $("no4"),
        $("yes4"),
        $("tease4"),
        [
          "Hey! That NO button is shy! 🙈",
          "Nice try, Pattu — my heart only knows YES 💗",
          "Almost gone… don’t make the stars sad ✨",
          "NO button ran away forever — tap YES! ❤️"
        ]
      );

      /* Step 6 -> Step 7 */
      $("n5").addEventListener("click", () => {
        $("finalText").textContent = FINAL_QUOTE;
        go(6);
        burst(36);
        Sky.releaseLanterns(14);
      });

      /* Step 7 -> Step 8 (Realistic Illustrated Two-Teddy Run & Hug Game) */
      $("n6").addEventListener("click", () => {
        HugGame.reset();
        go(7);
      });

      /* Step 8: Realistic Canvas Illustrated Two-Teddy Run & Hug Engine */
      const HugGame = (function () {
        const canvas = $("hugCanvas");
        const ctx = canvas.getContext("2d");
        let w = 420, h = 220;
        let rafId = null;

        let targetProgress = 0; // 0 to 1
        let progress = 0;       // smoothly interpolated
        let stridePhase = 0;
        let runEnergy = 0;
        let hugged = false;
        let hugTime = 0;
        let blinkTimer = 0;
        let particles = [];
        const TOTAL_TAPS = 10;
        let taps = 0;

        function resize() {
          const rect = canvas.parentElement.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          w = rect.width;
          h = rect.height;
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function spawnDust(x, y, dir) {
          for (let i = 0; i < 4; i++) {
            particles.push({
              x, y,
              vx: -dir * (0.8 + Math.random() * 1.4),
              vy: -(0.4 + Math.random() * 1.1),
              r: 2.5 + Math.random() * 3,
              life: 1,
              type: "dust"
            });
          }
        }

        function spawnHugHearts(cx, cy) {
          for (let i = 0; i < 18; i++) {
            const ang = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
            const spd = 0.8 + Math.random() * 2.2;
            particles.push({
              x: cx,
              y: cy,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 1.1,
              r: 5 + Math.random() * 5,
              life: 1,
              type: "heart",
              color: i % 2 === 0 ? "#f2a7c3" : "#e3c38a"
            });
          }
        }

        function drawMiniHeart(x, y, size, color, alpha) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = color;
          ctx.translate(x, y);
          ctx.beginPath();
          ctx.moveTo(0, size * 0.35);
          ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.55, -size * 1.15, 0, -size * 0.45);
          ctx.bezierCurveTo(size * 0.55, -size * 1.15, size, -size * 0.35, 0, size * 0.35);
          ctx.fill();
          ctx.restore();
        }

        function drawTeddy(x, y, facing, isFemale, phase, energy, isHugging, blink) {
          ctx.save();
          const bounce = isHugging ? Math.sin(hugTime * 3) * 1.5 : Math.abs(Math.sin(phase)) * (6 * energy);
          const lean = isHugging ? facing * 0.14 : facing * 0.12 * energy;

          ctx.translate(x, y - bounce);
          ctx.rotate(lean);
          ctx.scale(facing, 1);

          // Ground shadow
          ctx.save();
          ctx.scale(1, 0.3);
          ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
          ctx.beginPath();
          ctx.arc(0, (34 + bounce) * 3.3, 24 - bounce * 0.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          const furMain = isFemale ? "#c88d65" : "#a96e49";
          const furLight = isFemale ? "#e8bd9c" : "#d9a57e";
          const furDark = isFemale ? "#8e5938" : "#734427";

          const legSwing = isHugging ? 0 : Math.sin(phase) * 0.65 * energy;
          const armSwing = isHugging ? -0.95 : -Math.sin(phase) * 0.7 * energy;

          // Back leg
          ctx.save();
          ctx.translate(-5, 16);
          ctx.rotate(-legSwing);
          ctx.fillStyle = furDark;
          ctx.beginPath();
          ctx.roundRect(-7, 0, 14, 20, 7);
          ctx.fill();
          ctx.restore();

          // Back arm
          ctx.save();
          ctx.translate(5, -2);
          ctx.rotate(isHugging ? -1.1 : -armSwing);
          ctx.fillStyle = furDark;
          ctx.beginPath();
          ctx.roundRect(-5, 0, 12, 22, 6);
          ctx.fill();
          ctx.restore();

          // Plush body
          const bodyGrad = ctx.createRadialGradient(-4, 2, 4, 0, 6, 24);
          bodyGrad.addColorStop(0, furLight);
          bodyGrad.addColorStop(0.55, furMain);
          bodyGrad.addColorStop(1, furDark);
          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.ellipse(0, 6, 17, 20, 0, 0, Math.PI * 2);
          ctx.fill();

          // Soft belly patch
          ctx.fillStyle = furLight;
          ctx.beginPath();
          ctx.ellipse(3, 8, 9, 12, 0, 0, Math.PI * 2);
          ctx.fill();

          // Front leg
          ctx.save();
          ctx.translate(4, 16);
          ctx.rotate(legSwing);
          ctx.fillStyle = furMain;
          ctx.beginPath();
          ctx.roundRect(-7, 0, 14, 21, 7);
          ctx.fill();
          ctx.fillStyle = furLight;
          ctx.beginPath();
          ctx.ellipse(2, 19, 6, 3.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // Ears
          ctx.fillStyle = furMain;
          ctx.beginPath();
          ctx.arc(-12, -31, 8.5, 0, Math.PI * 2);
          ctx.arc(10, -32, 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = furLight;
          ctx.beginPath();
          ctx.arc(-12, -31, 4.5, 0, Math.PI * 2);
          ctx.arc(10, -32, 4.5, 0, Math.PI * 2);
          ctx.fill();

          // Head
          const headGrad = ctx.createRadialGradient(-3, -23, 3, 0, -19, 21);
          headGrad.addColorStop(0, furLight);
          headGrad.addColorStop(0.6, furMain);
          headGrad.addColorStop(1, furDark);
          ctx.fillStyle = headGrad;
          ctx.beginPath();
          ctx.arc(0, -19, 18, 0, Math.PI * 2);
          ctx.fill();

          // Snout
          ctx.fillStyle = furLight;
          ctx.beginPath();
          ctx.ellipse(8, -15, 8.5, 6.5, 0, 0, Math.PI * 2);
          ctx.fill();

          // Nose
          ctx.fillStyle = "#3a1f16";
          ctx.beginPath();
          ctx.ellipse(13, -17, 3.2, 2.3, 0, 0, Math.PI * 2);
          ctx.fill();

          // Rosy cheek
          ctx.fillStyle = "rgba(242, 140, 178, 0.45)";
          ctx.beginPath();
          ctx.ellipse(4, -13, 4.5, 2.8, 0, 0, Math.PI * 2);
          ctx.fill();

          // Eyes (happy closed arcs when hugging or blinking)
          ctx.strokeStyle = "#2b1610";
          ctx.fillStyle = "#2b1610";
          ctx.lineWidth = 2;
          if (isHugging || blink) {
            ctx.beginPath();
            ctx.arc(6, -22, 3.2, 0.15 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(6, -22, 2.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fff";
            ctx.beginPath();
            ctx.arc(7, -23, 0.9, 0, Math.PI * 2);
            ctx.fill();
          }

          // Cute bow / tie accent
          if (isFemale) {
            // Blush pink bow near ear
            ctx.fillStyle = "#f2a7c3";
            ctx.beginPath();
            ctx.ellipse(-6, -34, 5, 3, -0.4, 0, Math.PI * 2);
            ctx.ellipse(-14, -37, 5, 3, 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#e3c38a";
            ctx.beginPath();
            ctx.arc(-10, -35.5, 2.4, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Champagne gold bow tie
            ctx.fillStyle = "#e3c38a";
            ctx.beginPath();
            ctx.moveTo(4, -2);
            ctx.lineTo(-2, -6);
            ctx.lineTo(-2, 2);
            ctx.closePath();
            ctx.moveTo(4, -2);
            ctx.lineTo(10, -6);
            ctx.lineTo(10, 2);
            ctx.closePath();
            ctx.fill();
          }

          // Front arm (reaches forward to hug!)
          ctx.save();
          ctx.translate(2, -1);
          ctx.rotate(isHugging ? -1.25 : armSwing);
          ctx.fillStyle = furMain;
          ctx.beginPath();
          ctx.roundRect(-5, 0, 12, 23, 6);
          ctx.fill();
          ctx.restore();

          ctx.restore();
        }

        function drawScene() {
          ctx.clearRect(0, 0, w, h);

          // Moonlit sky gradient
          const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
          skyGrad.addColorStop(0, "#150e24");
          skyGrad.addColorStop(0.65, "#261634");
          skyGrad.addColorStop(1, "#180f20");
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, w, h);

          // Glowing moon
          const moonX = w * 0.5;
          const moonY = h * 0.25;
          const moonGlow = ctx.createRadialGradient(moonX, moonY, 6, moonX, moonY, 62);
          moonGlow.addColorStop(0, "rgba(255, 236, 195, 0.55)");
          moonGlow.addColorStop(0.45, "rgba(242, 167, 195, 0.16)");
          moonGlow.addColorStop(1, "rgba(242, 167, 195, 0)");
          ctx.fillStyle = moonGlow;
          ctx.beginPath();
          ctx.arc(moonX, moonY, 62, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#fff4dc";
          ctx.beginPath();
          ctx.arc(moonX, moonY, 16, 0, Math.PI * 2);
          ctx.fill();

          // Soft moonlit path
          const groundY = h * 0.76;
          const groundGrad = ctx.createLinearGradient(0, groundY - 12, 0, h);
          groundGrad.addColorStop(0, "rgba(242, 167, 195, 0.16)");
          groundGrad.addColorStop(1, "rgba(14, 9, 20, 0.95)");
          ctx.fillStyle = groundGrad;
          ctx.fillRect(0, groundY - 6, w, h - groundY + 6);

          // Smooth physics update
          progress += (targetProgress - progress) * 0.16;
          if (Math.abs(targetProgress - progress) > 0.004) {
            stridePhase += 0.34;
            runEnergy = Math.min(1, runEnergy + 0.18);
          } else {
            runEnergy *= 0.88;
          }

          if (hugged) hugTime += 0.045;
          blinkTimer = (blinkTimer + 1) % 190;
          const blink = blinkTimer > 182;

          // Center warm hug aura
          if (hugged) {
            const pulse = 1 + Math.sin(hugTime * 2.5) * 0.12;
            const aura = ctx.createRadialGradient(w / 2, groundY - 22, 8, w / 2, groundY - 22, 88 * pulse);
            aura.addColorStop(0, "rgba(242, 167, 195, 0.45)");
            aura.addColorStop(0.55, "rgba(227, 195, 138, 0.18)");
            aura.addColorStop(1, "rgba(242, 167, 195, 0)");
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(w / 2, groundY - 22, 88 * pulse, 0, Math.PI * 2);
            ctx.fill();
          }

          // Positions: start near edges, meet tightly in center for a real embrace
          const startMargin = Math.max(46, w * 0.14);
          const hugOffset = 15;
          const leftX = startMargin + progress * ((w / 2 - hugOffset) - startMargin);
          const rightX = (w - startMargin) - progress * ((w - startMargin) - (w / 2 + hugOffset));

          drawTeddy(leftX, groundY - 12, 1, false, stridePhase, runEnergy, hugged, blink);
          drawTeddy(rightX, groundY - 12, -1, true, stridePhase + 0.5, runEnergy, hugged, blink);

          // Floating labels beneath (Pattu's POV — switches to Together Forever on hug)
          ctx.font = "600 11px 'DM Sans', sans-serif";
          ctx.textAlign = "center";
          if (hugged) {
            ctx.fillStyle = "rgba(242, 167, 195, 0.98)";
            ctx.fillText("Together Forever ♡", w / 2, groundY + 34);
          } else {
            ctx.fillStyle = "rgba(227, 195, 138, 0.92)";
            ctx.fillText("Your Love ♡", leftX, groundY + 34);
            ctx.fillStyle = "rgba(242, 167, 195, 0.95)";
            ctx.fillText("Pattu ♡", rightX, groundY + 34);
          }

          if (hugged) {
            drawMiniHeart(w / 2, groundY - 62 - Math.sin(hugTime * 3) * 5, 11, "#f2a7c3", 0.95);
          }

          // Dust & heart particles
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.022;
            if (p.life <= 0) {
              particles.splice(i, 1);
              continue;
            }
            if (p.type === "dust") {
              ctx.globalAlpha = p.life * 0.55;
              ctx.fillStyle = "#f2a7c3";
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
              ctx.fill();
              ctx.globalAlpha = 1;
            } else {
              drawMiniHeart(p.x, p.y, p.r, p.color, p.life);
            }
          }

          rafId = requestAnimationFrame(drawScene);
        }

        function step() {
          if (hugged) return;
          taps = Math.min(TOTAL_TAPS, taps + 1);
          targetProgress = taps / TOTAL_TAPS;

          const startMargin = Math.max(46, w * 0.14);
          const leftX = startMargin + progress * ((w / 2 - 15) - startMargin);
          const rightX = (w - startMargin) - progress * ((w - startMargin) - (w / 2 + 15));
          spawnDust(leftX - 10, h * 0.76 + 8, 1);
          spawnDust(rightX + 10, h * 0.76 + 8, -1);

          const remaining = Math.max(0, (TOTAL_TAPS - taps) * 10);
          $("distancePill").textContent = remaining > 0
            ? `Distance: ${remaining} steps apart`
            : "Distance: 0 — Together! ❤️";

          if (taps < TOTAL_TAPS) {
            burst(4);
          } else {
            hugged = true;
            hugTime = 0;
            spawnHugHearts(w / 2, h * 0.52);
            $("hugPrompt").textContent = "The warmest hug in the whole world — just for you. 💕";
            $("hugWinMsg").style.display = "block";
            $("runHugBtn").style.display = "none";
            $("hugAgainBtn").style.display = "inline-flex";
            $("replayBtn").style.display = "inline-flex";
            burst(44);
            Sky.releaseLanterns(22);
          }
        }

        function reset() {
          taps = 0;
          targetProgress = 0;
          progress = 0;
          runEnergy = 0;
          hugged = false;
          hugTime = 0;
          particles = [];
          $("distancePill").textContent = "Distance: 100 steps apart";
          $("hugPrompt").textContent = "Tap fast to help both teddies run toward each other for a real warm hug!";
          $("hugWinMsg").style.display = "none";
          $("runHugBtn").style.display = "inline-flex";
          $("hugAgainBtn").style.display = "none";
          $("replayBtn").style.display = "none";
        }

        function init() {
          if (rafId) cancelAnimationFrame(rafId);
          resize();
          drawScene();
        }

        window.addEventListener("resize", resize);
        return { init, resize, step, reset };
      })();

      $("runHugBtn").addEventListener("click", () => HugGame.step());
      $("hugStage").addEventListener("click", () => HugGame.step());
      $("hugStage").addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          HugGame.step();
        }
      });
      $("hugAgainBtn").addEventListener("click", () => {
        HugGame.reset();
      });

      /* Replay from start */
      $("replayBtn").addEventListener("click", () => {
        candles.forEach((c) => c.classList.add("lit"));
        updateCakeGlow();
        $("wishText").textContent = "Tap all 3 candles and make a quiet wish… 🤫";
        $("n0").style.display = "none";
        resetNo1();
        resetNo4();
        HugGame.reset();
        go(0);
      });

      /* Init */
      window.addEventListener("load", () => {
        Sky.init();
        HugGame.init();
        updateCakeGlow();
        for (let i = 0; i < 6; i++) {
          setTimeout(spawnFlowHeart, i * 260);
        }
        if (heartTimer) clearInterval(heartTimer);
        heartTimer = setInterval(spawnFlowHeart, 620);
      });
    })();
