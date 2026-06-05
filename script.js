const root = document.documentElement;
const cursor = document.querySelector(".cursor");
const preloader = document.querySelector(".preloader");
const nav = document.querySelector(".nav");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const modal = document.querySelector(".modal");
const modalTitle = modal.querySelector("h2");
const modalClose = modal.querySelector(".modal__close");

window.addEventListener("load", () => {
  setTimeout(() => preloader.classList.add("is-gone"), 2200);
});

window.addEventListener("pointermove", (event) => {
  if (!cursor) return;
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
});

document.addEventListener("pointerover", (event) => {
  if (event.target.closest("a, button, input, [data-hover]")) {
    cursor?.classList.add("is-hovering");
  }
});

document.addEventListener("pointerout", (event) => {
  if (event.target.closest("a, button, input, [data-hover]")) {
    cursor?.classList.remove("is-hovering");
  }
});

window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 24);
  root.style.setProperty("--scroll", window.scrollY);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

document.querySelectorAll(".filter-bar button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-bar button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    document.querySelectorAll(".product").forEach((product) => {
      product.hidden = filter !== "all" && product.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".look-panel").forEach((panel) => {
  panel.addEventListener("click", () => {
    modalTitle.textContent = panel.dataset.modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  });
});

const closeModal = () => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
};

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
  });
});

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll("[data-count]").forEach((counter) => {
        const target = Number(counter.dataset.count);
        let value = 0;
        const step = Math.max(1, Math.ceil(target / 32));
        const tick = () => {
          value = Math.min(target, value + step);
          counter.textContent = value;
          if (value < target) requestAnimationFrame(tick);
        };
        tick();
      });
      countObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

document.querySelectorAll(".counters").forEach((item) => countObserver.observe(item));

document.querySelectorAll(".dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    const [city, address, hours] = dot.dataset.store.split(" / ");
    document.querySelector(".store-panel").innerHTML = `<strong>${city}</strong><br>${address}<br>${hours}`;
  });
});

document.querySelector(".newsletter form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  const original = button.textContent;
  button.textContent = "Access Requested";
  setTimeout(() => {
    button.textContent = original;
    event.currentTarget.reset();
  }, 1800);
});
