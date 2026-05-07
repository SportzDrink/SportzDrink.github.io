const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const contactForm = document.querySelector("#contactForm");
const storyboardViewers = document.querySelectorAll("[data-storyboard-viewer]");

window.addEventListener("pageshow", () => {
  document.body.classList.add("page-ready");
  document.body.classList.remove("page-exit");
});

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    });
  });
}

document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const url = new URL(link.href);
    const currentUrl = new URL(window.location.href);

    if (url.origin !== currentUrl.origin || url.pathname === currentUrl.pathname) {
      return;
    }

    event.preventDefault();
    document.body.classList.add("page-exit");

    window.setTimeout(() => {
      window.location.href = link.href;
    }, 180);
  });
});

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim() || "Portfolio visitor";
    const email = document.querySelector("#email").value.trim() || "No email provided";
    const message = document.querySelector("#message").value.trim() || "No message provided";

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=shineg657@fusdk12.net&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank", "noopener");
  });
}

storyboardViewers.forEach((viewer) => {
  const image = viewer.querySelector(".storyboard-viewer-image");
  const caption = viewer.querySelector(".storyboard-caption");
  const count = viewer.querySelector(".storyboard-count");
  const pageButtons = Array.from(viewer.querySelectorAll(".storyboard-pages button"));
  const prev = viewer.querySelector(".viewer-control.prev");
  const next = viewer.querySelector(".viewer-control.next");
  let currentIndex = 0;

  const showPage = (index) => {
    const nextIndex = (index + pageButtons.length) % pageButtons.length;
    if (nextIndex === currentIndex) return;
    currentIndex = nextIndex;
    const selected = pageButtons[currentIndex];

    image.classList.add("is-changing");

    window.setTimeout(() => {
      image.src = selected.dataset.src;
      image.alt = selected.dataset.alt;
      caption.textContent = selected.dataset.caption;
      count.textContent = `${currentIndex + 1} / ${pageButtons.length}`;

      pageButtons.forEach((button, buttonIndex) => {
        button.classList.toggle("active", buttonIndex === currentIndex);
      });

      image.classList.remove("is-changing");
    }, 180);
  };

  pageButtons.forEach((button, index) => {
    button.addEventListener("click", () => showPage(index));
  });

  if (prev && next && pageButtons.length > 1) {
    prev.addEventListener("click", () => showPage(currentIndex - 1));
    next.addEventListener("click", () => showPage(currentIndex + 1));
  }
});
