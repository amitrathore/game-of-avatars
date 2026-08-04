const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.getElementById("year").textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".manifesto > *, .section-heading > *, .feature > *, .entryways-intro > *, " +
    ".entryway > *, .waitlist > *, .contact > *:not(.contact-orbit)"
);

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
} else {
  revealTargets.forEach((target) => target.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
}

if (!reducedMotion) {
  const stage = document.querySelector(".fractal-stage");
  const copies = stage.querySelectorAll(".portrait-copy");

  stage.addEventListener("pointermove", (event) => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    copies.forEach((copy, index) => {
      const distance = index === 0 ? 18 : -14;
      const rotation = index === 0 ? 14 : -18;
      copy.style.transform = `translate(${x * distance}px, ${y * distance}px) rotate(${rotation}deg)`;
    });
  });

  stage.addEventListener("pointerleave", () => {
    copies[0].style.transform = "rotate(14deg)";
    copies[1].style.transform = "rotate(-18deg)";
  });
}
