 const SAMPLE_TESTIMONIALS = [
      {
        name: "Maya Lin",
        username: "mayalin_dev",
        role: "Staff Frontend Engineer",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
        text: "OceanApps has transformed the way we manage our operations. Their innovative solutions, reliable support, and user-friendly platform have made our daily processes much more efficient. Truly a great technology partner!"
      },
      {
        name: "Devon Brooks",
        username: "devonbrooks",
        role: "Design Systems Lead",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
        text: "Working with OceanApps has been a fantastic experience. Their team understands our requirements and delivers solutions that make a real difference. We appreciate their professionalism, commitment, and continuous support."
      },
      {
        name: "Sofia Alvarez",
        username: "sofiaalvarez",
        role: "Product Designer",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=160&q=80",
        text: "The solutions provided by OceanApps have helped us simplify complex workflows and improve productivity. Their technology is intuitive, efficient, and designed with real business needs in mind."
      },
      {
        name: "Liam O'Connor",
        username: "liamoconnor",
        role: "Founder",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
        text: "What makes OceanApps stand out is their dedication to customer satisfaction. From implementation to ongoing support, their team has been responsive, knowledgeable, and always ready to help."
      },
      {
        name: "Priya Nair",
        username: "priyanair",
        role: "Growth Engineer",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
        text: "OceanApps has played an important role in our digital transformation journey. Their forward-thinking approach and scalable solutions have helped us streamline operations and move confidently towards our goals."
      }
    ];

    function escapeHtml(value = "") {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function ensureMinItems(items, minCount = 10) {
      if (!Array.isArray(items) || items.length === 0) return [];
      let result = [...items];
      while (result.length < minCount) {
        result = result.concat(items);
      }
      return result;
    }

    function renderCard(item, isFlush = false) {
      const tag = item.profileLink ? "a" : "div";
      const linkAttrs = item.profileLink
        ? ` href="${escapeHtml(item.profileLink)}" target="_blank" rel="noopener noreferrer"`
        : "";

      return `
        <${tag}${linkAttrs} class="testimonial-card ${isFlush ? "testimonial-card--flush" : ""}">
          <div class="testimonial-card__glow"></div>
          <div class="testimonial-card__body">
            <p class="testimonial-card__text">&quot;${escapeHtml(item.text)}&quot;</p>
            <div class="testimonial-card__footer">
              <div class="testimonial-card__avatar">
                <img src="${escapeHtml(item.avatar)}" alt="${escapeHtml(item.name)}" loading="eager" />
              </div>
              <div class="testimonial-card__meta">
                <span class="testimonial-card__name">${escapeHtml(item.name)}</span>
                ${item.username ? `<span class="testimonial-card__username">@${escapeHtml(item.username)}</span>` : ""}
              </div>
            </div>
          </div>
        </${tag}>
      `;
    }

    function renderRow(items, { direction = "left", speed = 40, extraClass = "", isFlush = false } = {}) {
      const cardsHtml = items.map((item) => renderCard(item, isFlush)).join("");
      const dirClass = direction === "right" ? "marquee-track--right" : "";

      return `
        <div class="marquee-row ${extraClass}">
          <div class="marquee-track ${dirClass}" style="--duration: ${speed}s;">
            ${cardsHtml}
          </div>
          <div class="marquee-track ${dirClass}" aria-hidden="true" style="--duration: ${speed}s;">
            ${cardsHtml}
          </div>
        </div>
      `;
    }

    function renderTestimonialMarquee(container, {
      items = [],
      
      speed = 30,
      className = "",
      containerClassName = ""
    }) {
      const pool = ensureMinItems(items, 10);
      const extraClasses = `${containerClassName} ${className}`.trim();

     

      container.innerHTML = `
        <div class="marquee-root marquee-root--padded ${extraClasses}">
          ${renderRow(pool, { direction: "left", speed })}
        </div>
      `;
    }

    const mount = document.getElementById("testimonial-marquee");
    let currentVariant = "default";

    function update() {
      renderTestimonialMarquee(mount, {
        items: SAMPLE_TESTIMONIALS,
        variant: currentVariant,
        speed: 50
      });
    }

    document.getElementById("variantButtons").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-variant]");
      if (!btn) return;
      currentVariant = btn.dataset.variant;
      document.querySelectorAll("#variantButtons .btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });
      update();
    });

    
    update();