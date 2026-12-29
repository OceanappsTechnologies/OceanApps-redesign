
  (() => {
    const section = document.getElementById("footer-wordmark");
    if (!section) return;

    const box = section.querySelector("[data-wm-box]");
    const measure = section.querySelector("[data-wm-measure]");
    const stage = section.querySelector("[data-wm-stage]");
    if (!box || !measure || !stage) return;

    const fit = () => {
      const natural = measure.getBoundingClientRect().width + 6.5;
      if (natural <= 6.5) return;
      const size = (box.clientWidth / natural) * 100;
      box.style.setProperty("--wordmark-size", `${size}px`);
    };

    fit();

    if (window.ResizeObserver) {
      new ResizeObserver(fit).observe(box);
    } else {
      window.addEventListener("resize", fit);
    }

    document.fonts?.ready.then(fit).catch(() => {});

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          stage.classList.add("is-shown");
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(box);

    box.addEventListener("pointermove", (event) => {
      const rect = box.getBoundingClientRect();
      box.style.setProperty("--wx", `${event.clientX - rect.left}px`);
      box.style.setProperty("--wy", `${event.clientY - rect.top}px`);
    });
  })();
